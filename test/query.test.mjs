import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { query } from '../skills/analog-hot/scripts/query.mjs';

const SKILL = new URL('../skills/analog-hot/SKILL.md', import.meta.url);
const QUERY = fileURLToPath(new URL('../skills/analog-hot/scripts/query.mjs', import.meta.url));
const FIXTURE = fileURLToPath(new URL('./fixtures/index.json', import.meta.url));
const ENV = { ...process.env, ANALOG_HOT_DATA_FILE: FIXTURE };
const fixture = (...args) => execFileSync(process.execPath, [QUERY, ...args], { encoding: 'utf8', env: ENV });
const json = (...args) => JSON.parse(fixture(...args, '--json'));

test('today 对虚构夹具按十四天取精选，提供导读和原文', () => {
  const today = fixture('today');
  assert.match(today, /近 14 天/);
  assert.match(today, /虚构 LDO 导读/);
  assert.match(today, /虚构 ADC 工程实录/);
  assert.match(today, /\[原文\]/);
  assert.ok(today.length <= 4000);
  assert.equal(json('today').items.length, 2);
});

test('picks 使用指定窗口，只返回窗口内精选', () => {
  const picks = json('picks', '--days', '7');
  assert.equal(picks.days, 7);
  assert.deepEqual(picks.items.map(({ id }) => id), ['fixture-ldo']);
});

test('search 匹配标题、来源、作者、主题和方向，且能按栏目过滤', () => {
  for (const phrase of ['ldo', '虚构电路周刊', 'Example Author', '补偿', 'power']) {
    const result = json('search', phrase, '--days', '7', '--section', 'paper');
    assert.deepEqual(result.items.map(({ id }) => id), ['fixture-ldo']);
  }
  assert.deepEqual(json('search', 'LDO', '--section', 'learn').items, []);
  assert.match(fixture('search', '无结果关键词'), /未查到/);
});

test('item 输出导读、本站与原文，未收录 ID 返回空结果', () => {
  const [item] = json('item', 'fixture-ldo').items;
  assert.equal(item.guide, '虚构 LDO 导读');
  assert.equal(item.siteUrl, 'https://analoghot.cn/items/fixture-ldo.html');
  assert.equal(item.url, 'https://www.xiaohongshu.com/explore/0123456789abcdef01234567');
  assert.deepEqual(json('item', 'fixture-missing').items, []);
});

test('sources 可按关键词筛选并保留信源来源链接', () => {
  const [group] = json('sources', 'ADC').sourceGroups;
  assert.equal(group.title, '数据转换器');
  assert.equal(group.entries[0].name, '虚构 ADC 实验室');
  assert.equal(group.entries[0].links[0].url, 'https://example.invalid/lab');
  assert.deepEqual(json('sources', 'dummy-term').sourceGroups, []);
});

test('网站索引不可用时读取备用快照，快照无法找回当前网站已撤内容', async () => {
  const fixture = JSON.parse(await readFile(FIXTURE, 'utf8'));
  const fallbackUrl = 'https://example.invalid/latest.json';
  const requests = [];
  const snapshot = {
    generatedAt: fixture.generatedAt,
    items: [{ ...fixture.days[0].items[0], day: fixture.days[0].day }],
    picks: [{ id: 'fixture-ldo', guide: '虚构快照导读' }],
  };
  const result = JSON.parse(await query(['item', 'fixture-ldo', '--json'], {
    env: { ANALOG_HOT_DATA_URL: fallbackUrl }, backoff: 0,
    fetchImpl: async (url) => {
      requests.push(url);
      return url === fallbackUrl ? Response.json(snapshot) : new Response('', { status: 503 });
    },
  }));
  assert.equal(requests.at(-1), fallbackUrl);
  assert.equal(result.mode, 'snapshot');
  assert.equal(result.items[0].guide, '虚构快照导读');

  const live = JSON.parse(await query(['item', 'fixture-ldo', '--json'], {
    env: { ANALOG_HOT_DATA_URL: fallbackUrl }, backoff: 0,
    fetchImpl: async (url) => {
      assert.equal(url, 'https://analoghot.cn/items.json');
      return Response.json({ generatedAt: fixture.generatedAt, days: [] });
    },
  }));
  assert.equal(live.mode, 'website');
  assert.deepEqual(live.items, []);
});

test('Skill frontmatter 由合法 YAML 标量组成，名称与目录一致', async () => {
  const file = fileURLToPath(SKILL);
  const body = await readFile(file, 'utf8');
  const [, yaml] = /^---\n([^]*?)\n---\n/.exec(body);
  const pairs = yaml.split('\n').map((line) => {
    const match = /^([a-z][a-z-]*): ([^\s!&*{}\[\],#|>@`"'%][^\n]*)$/.exec(line);
    assert.ok(match && !match[2].includes(': ') && !match[2].includes(' #'), '预期为 YAML 普通标量');
    return match.slice(1);
  });
  const { name, description } = Object.fromEntries(pairs);
  assert.equal(name, basename(dirname(file)));
  assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(description.length > 0 && description.length <= 1024);
});

test('today 在四千字符内保留十二条精选的标题与双链接', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../.test-today-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  const input = JSON.parse(await readFile(FIXTURE, 'utf8'));
  const seed = input.days[0].items[0];
  const picks = Array.from({ length: 12 }, (_, i) => ({ ...seed, id: 'fixture-item-' + i }));
  input.days[0].items = picks;
  input.guides = Object.fromEntries(picks.map(({ id }) => [id, '虚构且很长的导读。'.repeat(90)]));
  const path = join(root, 'snapshot.json');
  await writeFile(path, JSON.stringify(input));
  const output = await query(['today'], { env: { ANALOG_HOT_DATA_FILE: path } });
  assert.ok(output.length <= 4000);
  assert.equal((output.match(/\[原文\]/g) ?? []).length, 12);
  assert.equal((output.match(/\[本站\]/g) ?? []).length, 12);
  assert.match(output, /导读。.*…/);
});
