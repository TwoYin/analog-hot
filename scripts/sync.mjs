import { execFileSync } from 'node:child_process';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  SITE, SECTIONS, createReader, jsonText, markdownLink, markdownText, parseIndex,
  readGuide, recent, rollingPicks, siteDay,
} from '../skills/analog-hot/scripts/public-data.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const REPOSITORY = /^[a-z\d][a-z\d-]{0,38}\/[a-z\d_.-]+$/i;

function repositoryName(root, env) {
  if (REPOSITORY.test(env.GITHUB_REPOSITORY ?? '')) return env.GITHUB_REPOSITORY;
  try {
    const remote = execFileSync('git', ['remote', 'get-url', 'origin'], {
      cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const repo = /^(?:git@github\.com:|ssh:\/\/git@github\.com(?::\d+)?\/|https?:\/\/github\.com\/)([^?#]+)$/i
      .exec(remote)?.[1].replace(/\.git$/, '').replace(/\/$/, '');
    if (REPOSITORY.test(repo ?? '')) return repo;
  } catch {
    // A downloaded source archive may have no Git metadata.
  }
  return null;
}

function replaceBlock(readme, name, content) {
  const start = '<!-- ' + name + ':start -->';
  const end = '<!-- ' + name + ':end -->';
  const from = readme.indexOf(start);
  const to = readme.indexOf(end);
  if (from < 0 || to < from + start.length || readme.indexOf(start, from + start.length) !== -1
      || readme.indexOf(end, to + end.length) !== -1) {
    throw new Error('README.md 自动区块标记无效：' + name);
  }
  const newline = readme.slice(from + start.length).startsWith('\r\n') ? '\r\n' : '\n';
  return readme.slice(0, from + start.length) + newline
    + content.replaceAll('\n', newline) + newline + readme.slice(to);
}

function installBlocks(repo) {
  const name = repo ?? '<owner>/analog-hot';
  const subscribe = [
    '**订阅 · Claude Code** · 依次运行 `/plugin marketplace add ' + name
      + '` 和 `/plugin install analog-hot@analog-hot`。'
      + (repo ? '' : '把 `<owner>` 换成本库所属账号。'),
    '**Codex** · [查看个人级和项目级安装](#给你的-agent-订阅)。',
    '**RSS** · [全部](https://analoghot.cn/rss.xml) · [精选](https://analoghot.cn/rss-pick.xml)',
  ].join('  \n');
  const personal = [
    '```sh',
    '( tmp="${TMPDIR:-/tmp}/analog-hot-$$"; mkdir -m 700 "$tmp" && { trap \'rm -rf "$tmp"\' EXIT; git clone --depth 1 \'https://github.com/'
      + name + '.git\' "$tmp/repo" && mkdir -p "$HOME/.agents/skills" && cp -R "$tmp/repo/skills/analog-hot" "$HOME/.agents/skills/"; } )',
    '```',
  ].join('\n');
  return { subscribe, personal };
}

const graphemes = new Intl.Segmenter('zh', { granularity: 'grapheme' });

function shortGuide(guide) {
  let length = 0;
  for (const { index, segment } of graphemes.segment(guide)) {
    if (++length > 90) return guide.slice(0, index) + '…';
    if (/[。！？]/u.test(segment)) return guide.slice(0, index + segment.length);
  }
  return guide;
}

function itemLine(item, { date = false, star = true } = {}) {
  const links = [markdownLink('本站', item.siteUrl), item.url && markdownLink('原文', item.url)].filter(Boolean);
  const meta = [date && item.day, SECTIONS[item.section], item.source].filter(Boolean).map(markdownText);
  return '- ' + (star && item.pick ? '★ ' : '') + '**' + markdownText(item.title) + '** · '
    + [...meta, ...links].join(' · ');
}

function itemList(items, { date, guides, compact = false } = {}) {
  return items.map((item) => {
    const guide = guides.get(item.id);
    return itemLine(item, { date, star: !compact })
      + (guide ? '\n\n  ' + markdownText(compact ? shortGuide(guide) : guide) : '');
  }).join('\n\n');
}

function sourcesMarkdown(groups) {
  const sections = groups.map(({ title, entries }) => '## ' + markdownText(title) + '\n\n'
    + entries.map(({ name, summary, links }) => '- **' + markdownText(name) + '**'
      + (summary ? ' · ' + markdownText(summary) : '')
      + ' · ' + links.map(({ label, url }) => markdownLink(label, url)).join(' · ')).join('\n'));
  return '# 优质信息源\n\n来自 Analog Hot 的公开信源目录。\n\n'
    + (sections.join('\n\n') || '当前没有公开信源。') + '\n';
}

async function collectGuides(reader, queue, warn) {
  const guides = new Map();
  let position = 0;
  let failed = 0;
  async function worker() {
    while (position < queue.length && reader.remaining > 0) {
      const { id } = queue[position++];
      try {
        const guide = await readGuide(reader, id);
        if (guide) guides.set(id, guide);
      } catch (error) {
        failed += 1;
        warn('导读 ' + id + '：' + error.message);
      }
    }
  }
  await Promise.all([worker(), worker()]);
  if (position && failed / position > 0.3) {
    throw new Error('单条 Markdown 失败 ' + failed + '/' + position + '，超过 30%，同步中止');
  }
  if (queue.length > position) warn('达到请求上限，' + (queue.length - position) + ' 条精选本次仅保留标题及链接');
  return { guides, attempted: position, failed, skipped: queue.length - position };
}

async function readIfPresent(path) {
  try {
    return await readFile(path);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function staleDays(root, files) {
  let years;
  try {
    years = await readdir(join(root, 'daily'), { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const obsolete = [];
  for (const year of years.filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))) {
    const dir = 'daily/' + year.name;
    for (const entry of await readdir(join(root, dir), { withFileTypes: true })) {
      const path = dir + '/' + entry.name;
      if (entry.isFile() && /^\d{4}-\d{2}-\d{2}\.md$/.test(entry.name)
          && entry.name.startsWith(year.name + '-') && !files.has(path)) obsolete.push(path);
    }
  }
  return obsolete.sort();
}

async function publish(root, makeFiles) {
  const stage = join(root, '.sync-stage');
  await mkdir(stage);
  const moves = [];
  let keepBackup = false;
  try {
    const readme = await readFile(join(root, 'README.md'), 'utf8');
    const files = makeFiles(readme);
    const changed = [];
    for (const [path, content] of files) {
      const current = await readIfPresent(join(root, path));
      if (current?.equals(Buffer.from(content))) continue;
      changed.push({ path, write: true, existed: current !== null });
      const output = join(stage, 'next', path);
      await mkdir(dirname(output), { recursive: true });
      await writeFile(output, content);
    }
    for (const path of await staleDays(root, files)) changed.push({ path, write: false, existed: true });
    // Prepare every output and backup parent before changing the published paths.
    for (const { path, write, existed } of changed) {
      if (write) await mkdir(dirname(join(root, path)), { recursive: true });
      if (existed) await mkdir(dirname(join(stage, 'prior', path)), { recursive: true });
    }
    try {
      for (const { path, write, existed } of changed) {
        const destination = join(root, path);
        const backup = join(stage, 'prior', path);
        if (existed) await rename(destination, backup);
        const move = { destination, backup, existed, installed: false };
        moves.push(move);
        if (write) {
          await rename(join(stage, 'next', path), destination);
          move.installed = true;
        }
      }
    } catch (error) {
      const failures = [];
      for (const move of moves.reverse()) {
        try {
          if (move.existed) await rename(move.backup, move.destination);
          else if (move.installed) await rm(move.destination);
        } catch (recoveryError) {
          failures.push(recoveryError);
        }
      }
      if (failures.length) {
        keepBackup = true;
        throw new Error('替换及回滚失败，备份保留在 .sync-stage/prior', { cause: error });
      }
      throw error;
    }
    return changed.length;
  } finally {
    if (!keepBackup) await rm(stage, { recursive: true, force: true });
  }
}

export async function sync({ root = ROOT, env = process.env, fetchImpl, backoff, warn = console.warn } = {}) {
  const started = performance.now();
  const repo = repositoryName(root, env);
  const configRepo = repo ?? 'OWNER/analog-hot';
  const reader = createReader({
    agent: 'AnalogHotGitHubSync/0.1 (+https://github.com/' + configRepo + ')',
    limit: 80, fetchImpl, backoff,
  });
  const index = await reader.get(SITE + '/items.json', JSON.parse);
  const snapshot = parseIndex(index);
  const { generatedAt, days, items, sourceGroups } = snapshot;
  const window = rollingPicks(items, generatedAt);
  const fortnight = recent(items.filter(({ pick }) => pick), generatedAt, 14);
  const dailyPicks = days.flatMap(({ items }) => items.filter(({ pick }) => pick));
  const queue = [...new Map([...fortnight, ...dailyPicks].filter((item) => item.kind !== 'card')
    .map((item) => [item.id, item])).values()];
  let warnings = 0;
  const { guides, attempted, failed, skipped } = await collectGuides(reader, queue, (message) => {
    warnings += 1;
    warn(message);
  });
  const picks = window.items.slice(0, 12);
  const withGuide = (item) => guides.has(item.id) ? { ...item, guide: guides.get(item.id) } : item;
  const config = jsonText({ dataUrl: 'https://raw.githubusercontent.com/' + configRepo + '/main/data/latest.json' }, 2);

  const changed = await publish(root, (readme) => {
    const weekCount = recent(fortnight, generatedAt, 7).length;
    const dateStats = '近 7 天精选 ' + weekCount + ' 条，这里列最新 12 条，全部见 [往期](daily/)';
    const pickText = itemList(picks, { date: true, guides, compact: true }) || '近 14 天暂无精选。';
    const { subscribe, personal } = installBlocks(repo);
    let updated = replaceBlock(readme, 'install', subscribe);
    updated = replaceBlock(updated, 'install-codex', personal);
    updated = replaceBlock(updated, 'picks', pickText);
    updated = replaceBlock(updated, 'stats', dateStats);
    const files = new Map([
      ['README.md', updated],
      ['SOURCES.md', sourcesMarkdown(sourceGroups)],
      ['data/latest.json', jsonText({
        generatedAt, picks: fortnight.map(withGuide), items: recent(items, generatedAt, 30), sourceGroups,
      }, 2)],
      ['data/config.json', config],
      ['skills/analog-hot/scripts/data-config.json', config],
    ]);
    for (const { day, items: entries } of days) {
      files.set('daily/' + day.slice(0, 4) + '/' + day + '.md',
        '# Analog Hot · ' + day + '\n\n' + (itemList(entries, { guides }) || '当天暂无条目。') + '\n');
    }
    return files;
  });

  return {
    requests: reader.count, seconds: Number(((performance.now() - started) / 1000).toFixed(2)),
    generatedAt, days: days.length, items: items.length, picksWindow: window.days,
    readmePicks: picks.length, sources: sourceGroups.reduce((sum, { entries }) => sum + entries.length, 0),
    attemptedGuides: attempted, guides: guides.size, failedGuides: failed, skippedGuides: skipped, warnings, changed,
  };
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    if (process.argv[2] === '--print-date') {
      const { generatedAt } = JSON.parse(await readFile('data/latest.json', 'utf8'));
      console.log(siteDay(generatedAt));
    } else {
      console.log(JSON.stringify(await sync()));
    }
  } catch (error) {
    console.error('同步失败：' + error.message);
    process.exitCode = 1;
  }
}
