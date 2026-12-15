import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { sync } from '../scripts/sync.mjs';
import {
  SITE, cleanUrl, guideFromMarkdown, parseIndex, rollingPicks,
} from '../skills/analog-hot/scripts/public-data.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const FIXTURE = JSON.parse(await readFile(new URL('./fixtures/index.json', import.meta.url)));
const ENV = { GITHUB_REPOSITORY: 'fixture-owner/analog-hot' };
const README = '手写开头\r\n<!-- install:start -->\r\n待更新\r\n<!-- install:end -->\r\n'
  + '<!-- picks:start -->\r\n待更新\r\n<!-- picks:end -->\r\n'
  + '手写中间\r\n<!-- stats:start -->\r\n待更新\r\n<!-- stats:end -->\r\n'
  + '<!-- install-codex:start -->\r\n待更新\r\n<!-- install-codex:end -->\r\n手写结尾\r\n';
const GUIDE = '# 虚构标题\n\n## 导读\n\n虚构 **文字** <img src="https://example.invalid/image">\n'
  + '第二段 &lt;script&gt;。\n\n## 对谁有用\n\n这段不进入导读。\n\n## 来源\n\n- 原文\n';
const stripBlocks = (text) => text.replace(/(<!-- (install|install-codex|picks|stats):start -->)[\s\S]*?(<!-- \2:end -->)/g, '$1$3');

async function workspace(t, parent = ROOT) {
  const root = await mkdtemp(join(parent, '.test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'README.md'), README);
  return root;
}

async function tree(root, prefix = '') {
  const files = {};
  for (const entry of await readdir(join(root, prefix), { withFileTypes: true })) {
    const name = join(prefix, entry.name);
    if (entry.isDirectory()) Object.assign(files, await tree(root, name));
    else files[name] = await readFile(join(root, name), 'utf8');
  }
  return files;
}

function mock(index = FIXTURE, detail = () => new Response(GUIDE), repo = ENV.GITHUB_REPOSITORY) {
  return async (url, options) => {
    assert.equal(options.redirect, 'error');
    assert.equal(options.headers['User-Agent'], 'AnalogHotGitHubSync/0.1 (+https://github.com/' + repo + ')');
    assert.equal(new URL(url).origin, SITE);
    if (url.endsWith('/items.json')) return Response.json(index);
    return detail(url);
  };
}

function run(root, fetchImpl, warn = () => {}) {
  return sync({ root, fetchImpl, warn, env: ENV, backoff: 0 });
}

test('最近精选不足六条则扩到十四天，包含边界日且无空日栏', async (t) => {
  const root = await workspace(t);
  const stats = await run(root, mock());
  const { days, items, generatedAt } = parseIndex(FIXTURE);
  assert.deepEqual(rollingPicks(items, generatedAt).items.map(({ id }) => id), ['fixture-ldo', 'fixture-adc']);
  const six = Array.from({ length: 6 }, (_, i) => ({ ...days[0].items[0], id: 'recent-' + i }));
  assert.equal(rollingPicks([...six, ...items], generatedAt).days, 7);
  assert.equal(stats.picksWindow, 14);
  assert.equal(stats.readmePicks, 2);
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  assert.match(readme, /虚构 ADC 工程实录/);
  assert.doesNotMatch(readme, /虚构参考源报告|2026-06-19/);
  assert.ok(readme.includes('近 7 天精选 1 条，这里列最新 12 条，全部见 [往期](daily/)'));
});

test('安装区块使用与备用数据地址一致的运行时仓库名并保留手写内容', async (t) => {
  const root = await workspace(t);
  await run(root, mock());
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  const config = JSON.parse(await readFile(join(root, 'data/config.json'), 'utf8'));
  const install = readme.split('<!-- install:start -->')[1].split('<!-- install:end -->')[0];
  assert.ok(install.includes('/plugin marketplace add fixture-owner/analog-hot'));
  assert.ok(install.includes('/plugin install analog-hot@analog-hot'));
  assert.ok(install.includes('[查看个人级和项目级安装](#给你的-agent-订阅)'));
  assert.ok(readme.includes("git clone --depth 1 'https://github.com/fixture-owner/analog-hot.git'"));
  assert.equal(config.dataUrl, 'https://raw.githubusercontent.com/fixture-owner/analog-hot/main/data/latest.json');
  assert.equal(stripBlocks(readme), stripBlocks(README));
});

test('没有环境变量和 Git origin 时显示账号占位符和替换提示', async (t) => {
  const root = await workspace(t, tmpdir());
  await sync({ root, env: {}, fetchImpl: mock(FIXTURE, undefined, 'OWNER/analog-hot') });
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  const install = readme.split('<!-- install:start -->')[1].split('<!-- install:end -->')[0];
  assert.ok(install.includes('/plugin marketplace add <owner>/analog-hot'));
  assert.ok(install.includes('把 `<owner>` 换成本库所属账号'));
  assert.ok(readme.includes("git clone --depth 1 'https://github.com/<owner>/analog-hot.git'"));
  assert.equal(stripBlocks(readme), stripBlocks(README));
});

test('README 只显示中文句末前的导读并按完整字符截断，日报保留星标和全文', async (t) => {
  const root = await workspace(t);
  const prefix = '测'.repeat(88) + '𠮷e\u0301';
  const longGuide = prefix + '遗留。第二句';
  for (const punctuation of '。！？') {
    const first = '版本 v1.2 已更新' + punctuation;
    await run(root, mock(FIXTURE, (url) => new Response('# 虚构标题\n\n## 导读\n\n'
      + (url.endsWith('fixture-adc.md') ? longGuide : first + '第二句'))));
    const files = await tree(root);
    const readme = files['README.md'];
    assert.ok(readme.includes('  ' + first + '\r\n'));
    assert.ok(readme.includes('  ' + prefix + '…\r\n'));
    assert.doesNotMatch(readme, /★|第二句|遗留/);
    assert.match(readme, /\[本站\].*\[原文\]/);
    assert.ok(files['daily/2026/2026-06-13.md'].includes(longGuide));
    assert.match(files['daily/2026/2026-06-13.md'], /- ★ /);
    assert.equal(JSON.parse(files['data/latest.json']).picks[1].guide, longGuide);
  }
});

test('--print-date 取快照的北京日期，跨年时不受本机时区影响', async (t) => {
  const root = await workspace(t);
  await mkdir(join(root, 'data'));
  await writeFile(join(root, 'data/latest.json'), JSON.stringify({ generatedAt: '2026-12-31T16:00:00Z' }));
  const result = spawnSync(process.execPath, [join(ROOT, 'scripts/sync.mjs'), '--print-date'], {
    cwd: root, env: { ...process.env, TZ: 'America/Chicago' }, encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, '2027-01-01\n');
});

test('README 无精选时给出一条说明，标记以外保持原始字节', async (t) => {
  const root = await workspace(t);
  const index = { generatedAt: FIXTURE.generatedAt, days: [], archive: [] };
  await run(root, mock(index));
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  assert.match(readme, /近 14 天暂无精选/);
  assert.equal(stripBlocks(readme), stripBlocks(README));
  assert.match(readme, /<!-- stats:start -->\r\n/);
});

test('撤回从 README、日报、快照和信源中消失，过期日期文件被移除', async (t) => {
  const root = await workspace(t);
  await run(root, mock());
  const index = structuredClone(FIXTURE);
  index.days[0].items.shift();
  index.days.pop();
  index.archive = [];
  index.sourceGroups = [];
  await run(root, mock(index));
  const files = await tree(root);
  assert.ok(files['daily/2026/2026-06-20.md'].includes('虚构讲座'));
  assert.ok(!Object.hasOwn(files, 'daily/2026/2026-06-13.md'));
  assert.doesNotMatch(Object.values(files).join(' '), /虚构 LDO|fixture-ldo|fixture-adc|fixture-old|虚构 ADC 实验室/);
});

test('规范小红书链接、舍弃非法地址，并转义标题和导读', async (t) => {
  const root = await workspace(t);
  await run(root, mock());
  const output = await tree(root);
  const all = Object.values(output).join(' ');
  assert.match(all, /https:\/\/www\.xiaohongshu\.com\/explore\/0123456789abcdef01234567/);
  assert.doesNotMatch(all, /xsec_|shareRedId|share_id|javascript:|file:\/\/|<b>|<img|<script>/i);
  assert.match(output['README.md'], /&lt;b&gt;/);
  assert.ok(output['README.md'].includes('\\!\\[图片\\]'));
  assert.match(output['README.md'], /&lt;script&gt;/);
  assert.doesNotMatch(output['README.md'], /这段不进入导读/);
  assert.equal(cleanUrl('https://www.xiaohongshu.com/other?xsec_token=fictional'), null);
  assert.equal(cleanUrl('https://example.invalid/?xsec_token=fictional'), null);
  assert.equal(cleanUrl('http://127.0.0.1/fiction'), null);
  assert.equal(cleanUrl('https://reader:private@example.invalid/fiction'), null);
  const json = JSON.parse(output['data/latest.json']);
  assert.equal(json.picks[0].guide.startsWith('虚构 **文字**'), true);
  assert.equal(json.items.find(({ id }) => id === 'fixture-untrusted').url, null);
  assert.equal(json.items.find(({ id }) => id === 'fixture-old').day, '2026-05-30');
  assert.equal(json.sourceGroups[0].entries[0].links.length, 1);
});

test('Markdown 容忍 CRLF、站点转义、空导读及其他段落', () => {
  assert.equal(guideFromMarkdown('# A\r\n\r\n## 导读 ###\r\n\r\nA \\* B\r\n\r\n## 来源\r\nC'), 'A * B');
  assert.equal(guideFromMarkdown('# A\n## 原文摘要\n保留在上游\n## 来源\nC'), '');
  assert.equal(guideFromMarkdown('# A\n```md\n## 导读\n假的\n```\n## 来源\nC'), '');
});

test('同一输入两次生成相同字节，第二次无写入', async (t) => {
  const root = await workspace(t);
  const first = await run(root, mock());
  assert.ok(first.changed > 0);
  const files = await tree(root);
  const second = await run(root, mock());
  assert.equal(second.changed, 0);
  assert.deepEqual(await tree(root), files);
  assert.equal(files['data/config.json'], files['skills/analog-hot/scripts/data-config.json']);
});

test('索引请求失败会重试两次，索引结构错误也不改动文件', async (t) => {
  const root = await workspace(t);
  await run(root, mock());
  const before = await tree(root);
  let requests = 0;
  await assert.rejects(run(root, async () => {
    requests += 1;
    return new Response('fictional outage', { status: 503 });
  }), /503/);
  assert.equal(requests, 3);
  await assert.rejects(run(root, mock({ ...FIXTURE, days: [{ day: '2026-02-31', items: [] }] })), /日期/);
  assert.deepEqual(await tree(root), before);
});

test('单条 Markdown 失败超过三成则整体放弃', async (t) => {
  const root = await workspace(t);
  await run(root, mock());
  const before = await tree(root);
  const warnings = [];
  await assert.rejects(run(root, mock(FIXTURE, (url) => url.endsWith('fixture-ldo.md')
    ? new Response('fictional outage', { status: 404 }) : new Response(GUIDE)), (line) => warnings.push(line)), /1\/2.*30%/);
  assert.equal(warnings.length, 1);
  assert.deepEqual(await tree(root), before);
});

test('少量导读请求失败仍保留条目链接，瞬时错误可以重试恢复', async (t) => {
  const root = await workspace(t);
  const index = structuredClone(FIXTURE);
  const extra = Array.from({ length: 3 }, (_, id) => ({ ...index.days[0].items[0], id: 'extra-' + id }));
  index.days[0].items.push(...extra);
  let transient = 0;
  const stats = await run(root, mock(index, (url) => {
    if (url.endsWith('fixture-ldo.md')) return new Response('', { status: 404 });
    if (url.endsWith('extra-0.md') && transient++ === 0) return new Response('', { status: 503 });
    return new Response(GUIDE);
  }));
  const latest = JSON.parse((await tree(root))['data/latest.json']);
  assert.equal(stats.failedGuides, 1);
  assert.equal(stats.guides, 4);
  assert.equal(latest.picks.find(({ id }) => id === 'fixture-ldo').guide, undefined);
  assert.equal(latest.picks.find(({ id }) => id === 'extra-0').guide.startsWith('虚构'), true);
});

test('同步遵守 80 次请求上限和最多两个并发', async (t) => {
  const root = await workspace(t);
  const index = structuredClone(FIXTURE);
  index.days[1].items = Array.from({ length: 90 }, (_, id) => ({ ...FIXTURE.days[1].items[0], id: 'extra-' + id }));
  let active = 0;
  let peak = 0;
  const result = await run(root, mock(index, async () => {
    active += 1;
    peak = Math.max(peak, active);
    await delay(1);
    active -= 1;
    return new Response(GUIDE);
  }));
  assert.equal(peak, 2);
  assert.equal(result.requests, 80);
  assert.equal(result.skippedGuides, 12);
});

test('同一索引跨北京时间日期复跑，整棵文件树逐字节相同且无改动', async (t) => {
  const root = await workspace(t, tmpdir());
  async function snapshot() {
    const entries = await readdir(root, { recursive: true, withFileTypes: true });
    return new Map(await Promise.all(entries.filter((entry) => entry.isFile()).map(async (entry) => {
      const path = join(entry.parentPath, entry.name);
      return [path, await readFile(path)];
    })));
  }

  // 北京时间从 6 月 26 日跨到 27 日，夹具中的精选会跨出两个滚动窗口的边界。
  const firstTime = Date.parse('2026-06-26T06:47:00Z');
  t.mock.timers.enable({ apis: ['Date'], now: firstTime });
  const first = await run(root, mock());
  assert.ok(first.changed > 0);
  const files = await snapshot();

  t.mock.timers.setTime(firstTime + 12 * 60 * 60 * 1000);
  const second = await run(root, mock());
  assert.equal(second.changed, 0);
  assert.deepEqual(await snapshot(), files);
});
