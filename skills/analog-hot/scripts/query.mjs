import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  SITE, SECTIONS, cleanUrl, createReader, jsonText, markdownLink, markdownText, parseIndex,
  plainText, readGuide, recent, rollingPicks, validId,
} from './public-data.mjs';

const USAGE = 'query.mjs today | picks [--days N] | search <关键词> [--days N] [--section ai|paper|industry|learn] | item <id> | sources [关键词] [通用选项 --json]';
const MAX_MARKDOWN = 4000;
const CONFIG = new URL('./data-config.json', import.meta.url);

function usageError() {
  return new Error(USAGE);
}

function parseArgs(args) {
  const positionals = [];
  const options = {};
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (!arg.startsWith('--')) {
      positionals.push(arg);
      continue;
    }
    const flag = arg.slice(2);
    if (Object.hasOwn(options, flag)) throw usageError();
    if (flag === 'json') options.json = true;
    else if (flag === 'days' || flag === 'section') {
      const value = args[++i];
      if (!value || value.startsWith('--')) throw usageError();
      options[flag] = value;
    } else throw usageError();
  }
  const [command, ...words] = positionals;
  const validCommands = ['today', 'picks', 'search', 'item', 'sources'];
  if (!validCommands.includes(command)) throw usageError();
  if (options.days !== undefined) {
    if (!['picks', 'search'].includes(command) || !/^[1-9]\d*$/.test(options.days)
        || !Number.isSafeInteger(Number(options.days))) throw usageError();
    options.days = Number(options.days);
  }
  if (options.section && (command !== 'search' || !Object.hasOwn(SECTIONS, options.section))) throw usageError();
  if (['today', 'picks'].includes(command) && words.length) throw usageError();
  if (command === 'item' && (words.length !== 1 || !validId(words[0]))) throw usageError();
  if (command === 'search' && !words.join(' ').trim()) throw usageError();
  return { command, phrase: words.join(' ').trim(), ...options };
}

function parseSnapshot(data) {
  if (!Array.isArray(data?.items) || !Array.isArray(data.picks)) throw new Error('备用快照结构无效');
  const days = new Map();
  for (const item of data.items) {
    if (!days.has(item?.day)) days.set(item?.day, []);
    days.get(item?.day).push({
      ...item,
      ...(item?.originalTitle && { titleZh: item.title, title: item.originalTitle }),
      ...(item?.kind === 'card' && { url: cleanUrl(item.siteUrl)?.startsWith(SITE + '/cards/')
        ? new URL(item.siteUrl).pathname : null }),
    });
  }
  const snapshot = parseIndex({
    generatedAt: data.generatedAt, days: [...days].map(([day, items]) => ({ day, items })),
    sourceGroups: data.sourceGroups,
  });
  const guides = new Map(data.picks.filter((item) => validId(item?.id))
    .map(({ id, guide }) => [id, plainText(guide)]));
  return { ...snapshot, guides };
}

async function load(reader, env) {
  if (env.ANALOG_HOT_DATA_FILE) {
    const input = JSON.parse(await readFile(env.ANALOG_HOT_DATA_FILE, 'utf8'));
    const snapshot = Array.isArray(input?.days) ? parseIndex(input) : parseSnapshot(input);
    const guides = snapshot.guides ?? new Map();
    for (const [id, guide] of Object.entries(input.guides ?? {})) guides.set(id, plainText(guide));
    return { ...snapshot, guides, mode: 'fixture' };
  }
  try {
    const snapshot = await reader.get(SITE + '/items.json', (body) => parseIndex(JSON.parse(body)));
    return { ...snapshot, guides: new Map(), mode: 'website' };
  } catch {
    const configured = env.ANALOG_HOT_DATA_URL ?? await readFile(CONFIG, 'utf8')
      .then((body) => JSON.parse(body).dataUrl, () => null);
    const url = cleanUrl(configured);
    if (!url) throw new Error('网站索引不可用，且没有有效的备用快照地址');
    const snapshot = await reader.get(url, (body) => parseSnapshot(JSON.parse(body)));
    return { ...snapshot, mode: 'snapshot' };
  }
}

function matches(phrase, fields) {
  const haystack = fields.join(' ').normalize('NFKC').toLowerCase();
  return phrase.normalize('NFKC').toLowerCase().split(/\s+/).every((term) => haystack.includes(term));
}

function itemResults(options, data) {
  const { command, phrase, section } = options;
  if (command === 'today') {
    const window = rollingPicks(data.items, data.generatedAt);
    return { days: window.days, items: window.items.slice(0, 12) };
  }
  if (command === 'item') return { items: data.items.filter(({ id }) => phrase === id) };
  const days = options.days ?? (command === 'picks' ? 14 : 30);
  const rows = recent(data.items, data.generatedAt, days);
  if (command === 'picks') return { days, items: rows.filter(({ pick }) => pick) };
  return { days, items: rows.filter((item) => (!section || section === item.section)
    && matches(phrase, [item.title, item.originalTitle, item.source, item.author, ...item.topics, ...item.directions])) };
}

async function addGuides(reader, data, items, maximum) {
  const guides = data.guides;
  let detailsUnavailable = 0;
  if (data.mode === 'website') {
    const candidates = items.filter(({ kind }) => kind !== 'card').slice(0, maximum);
    for (let i = 0; i < candidates.length; i += 2) {
      await Promise.all(candidates.slice(i, i + 2).map(async ({ id }) => {
        try {
          guides.set(id, await readGuide(reader, id));
        } catch {
          detailsUnavailable += 1;
        }
      }));
    }
  }
  return { items: items.map((item) => guides.get(item.id) ? { ...item, guide: guides.get(item.id) } : item),
    ...(detailsUnavailable && { detailsUnavailable }) };
}

export async function query(args, { env = process.env, fetchImpl, backoff } = {}) {
  const options = parseArgs(args);
  const reader = createReader({ agent: 'Mozilla/5.0 (compatible; AnalogHotDaily/0.1; feed reader)', limit: 41, fetchImpl, backoff });
  const data = await load(reader, env);
  const result = { command: options.command, generatedAt: data.generatedAt, mode: data.mode };
  if (options.command === 'sources') {
    result.sourceGroups = data.sourceGroups.map(({ title, entries }) => ({
      title, entries: entries.filter(({ name, summary, links }) =>
        matches(options.phrase, [title, name, summary, ...links.flatMap(({ label, url }) => [label, url])])),
    })).filter(({ entries }) => entries.length);
  } else {
    const selection = itemResults(options, data);
    if (selection.days) result.days = selection.days;
    // Search shows the matching index. Use item to read a search result's guide.
    Object.assign(result, await addGuides(reader, data, selection.items, options.command === 'search' ? 0 : 12));
  }
  return options.json ? jsonText(result, 2) : compactMarkdown(result);
}

const LABELS = { today: '最近精选', picks: '精选', search: '搜索结果', item: '条目', sources: '优质信息源' };

function shorten(text, length) {
  const chars = [...text];
  return chars.length > length ? chars.slice(0, length - 1).join('') + '…' : text;
}

function itemCard(item, guideLength) {
  const links = [markdownLink('本站', item.siteUrl), item.url && markdownLink('原文', item.url)].filter(Boolean);
  const meta = [item.day, SECTIONS[item.section], item.source].filter(Boolean).map(markdownText);
  return '- **' + markdownText(shorten(item.title, 260)) + '** · ' + [...meta, ...links].join(' · ')
    + (item.guide && guideLength > 0 ? '\n  ' + shorten(markdownText(item.guide), guideLength) : '');
}

function compactMarkdown(result) {
  const title = LABELS[result.command] + (result.days ? '（近 ' + result.days + ' 天）' : '');
  const date = result.generatedAt + (result.mode === 'snapshot' ? ' · GitHub 备用快照' : '');
  const note = result.detailsUnavailable ? '\n\n有 ' + result.detailsUnavailable + ' 条导读暂不可用。' : '';
  const intro = '# ' + title + '\n\n数据时间：' + date + note + '\n\n';
  let guideLength = 360;
  if (result.command === 'today' && result.items.some(({ guide }) => guide)) {
    const metadataLength = result.items.reduce((total, item) => total + itemCard(item, 0).length + 2, 0);
    const described = result.items.filter(({ guide }) => guide).length;
    guideLength = Math.max(0, Math.min(360, Math.floor(
      (MAX_MARKDOWN - intro.length - metadataLength - 64) / described,
    ) - 5));
  }
  const rows = result.items ? result.items.map((item) => itemCard(item, guideLength))
    : result.sourceGroups.flatMap(({ title: group, entries }) => entries.map(({ name, summary, links }) =>
      '- **' + markdownText(shorten(name, 160)) + '** · ' + markdownText(shorten(group, 100))
      + (summary ? ' · ' + markdownText(shorten(summary, 250)) : '')
      + ' · ' + links.slice(0, 4).map(({ label, url }) => markdownLink(shorten(label, 80), url)).join(' · ')));
  let output = intro;
  for (const row of rows) {
    if (output.length + row.length + 64 > MAX_MARKDOWN) {
      output += '结果超过展示长度，请用 --json 查看。\n';
      break;
    }
    output += row + '\n\n';
  }
  if (!rows.length) output += '未查到符合条件的公开记录。\n';
  return output.trimEnd() + '\n';
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const args = process.argv.slice(2);
  try {
    if (args.includes('--help') || !args.length) console.log(USAGE);
    else process.stdout.write(await query(args));
  } catch (error) {
    console.error('查询失败：' + error.message);
    process.exitCode = 1;
  }
}
