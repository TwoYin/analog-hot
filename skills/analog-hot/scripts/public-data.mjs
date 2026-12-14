import { isIP } from 'node:net';

export const SITE = 'https://analoghot.cn';
export const SECTIONS = {
  ai: 'AI×模拟实践', paper: '论文前沿', industry: '行业资讯', learn: '学习',
};
const DAY = 86_400_000;
const SECRET_PARAMETER = /(?:xsec_[a-z0-9_]+|shareredid|share_id)/i;
export const validId = (value) => typeof value === 'string' && /^[a-z\d][a-z\d_-]{0,127}$/i.test(value);
const validDay = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);

export function siteDay(value) {
  return new Date(Date.parse(value) + 8 * 3_600_000).toISOString().slice(0, 10);
}

export function cleanUrl(raw) {
  if (typeof raw !== 'string' || !/^https?:\/\//i.test(raw.trim())) return null;
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.toLowerCase().replace(/\.$/, '');
    if (url.username || url.password || isIP(host.replace(/^\[|\]$/g, ''))
        || host === 'localhost' || host.endsWith('.localhost')) return null;
    if (/(^|\.)(xiaohongshu\.com|xhslink\.com)$/.test(host)) {
      const id = /^\/(?:explore|discovery\/item|user\/profile\/[a-f\d]{24})\/([a-f\d]{24})\/?$/i.exec(url.pathname)?.[1];
      return id ? 'https://www.xiaohongshu.com/explore/' + id.toLowerCase() : null;
    }
    if (SECRET_PARAMETER.test(decodeURIComponent(url.pathname + url.search + url.hash))) return null;
    return url.href;
  } catch {
    return null;
  }
}

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
export function plainText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/&(amp|lt|gt|quot|apos);/g, (_, key) => entities[key])
    .replace(/https?:\/\/[^\s<>"'，。；、！？）》】\])]+/gi, (url) => cleanUrl(url) ?? '［链接已移除］')
    .replace(/\b(?:xsec_[a-z0-9_]+|shareredid|share_id)\b["']?\s*[:=]\s*["']?[^\s"'&，。；、！？）》】\])]+/gi, '［参数已移除］')
    .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

export function markdownText(value) {
  return value.replace(/[&<>]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[character])
    .replace(/[\\`*_\[\]{}()!#|~]/g, '\\$&')
    .replace(/^([-+>]|\d+[.)])(?= )/, '\\$&');
}

export function markdownLink(label, url) {
  return '[' + markdownText(label) + '](<' + url.replace(/[<>"\\]/g, (c) => '%' + c.charCodeAt(0).toString(16)) + '>)';
}

export function jsonText(data, indent) {
  return JSON.stringify(data, null, indent).replace(/[<>&]/g, (c) =>
    '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')) + '\n';
}

export function guideFromMarkdown(markdown) {
  let found = false;
  let fence = '';
  const guide = [];
  for (const line of markdown.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = '';
      continue;
    }
    if (fence) continue;
    if (/^ {0,3}#{1,2}\s+/.test(line)) {
      if (found) break;
      found = /^ {0,3}##\s+导读(?:[\s：:#（(]|$)/.test(line);
    } else if (found) {
      guide.push(line);
    }
  }
  // The site escapes inline Markdown in its plain-text guide.
  return plainText(guide.join(' ').replace(/\\([\\`*_\[\]])/g, '$1'));
}

const stringList = (value) => Array.isArray(value) ? value.map(plainText).filter(Boolean) : [];
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function indexedItem(item, day) {
  if (!isRecord(item) || !validId(item.id) || !plainText(item.titleZh || item.title)) {
    throw new Error('条目结构无效');
  }
  const cardPath = item.kind === 'card' && typeof item.url === 'string'
    && /^\/?cards\/[a-z\d_-]+\.html$/i.test(item.url) ? item.url : null;
  const section = Object.hasOwn(SECTIONS, item.section) ? item.section : null;
  return {
    id: item.id,
    day,
    title: plainText(item.titleZh || item.title),
    ...(item.titleZh && { originalTitle: plainText(item.title) }),
    section,
    source: plainText(item.source),
    author: plainText(item.author),
    topics: stringList(item.topics),
    directions: stringList(item.directions),
    url: cleanUrl(item.url),
    siteUrl: new URL(cardPath || '/items/' + item.id + '.html', SITE + '/').href,
    pick: item.pick === true,
    ...(item.kind === 'card' && { kind: 'card' }),
  };
}

function sourceGroups(groups = []) {
  if (!Array.isArray(groups)) throw new Error('信源分组结构无效');
  return groups.map((group) => {
    if (!isRecord(group) || !plainText(group.title) || !Array.isArray(group.entries)) {
      throw new Error('信源分组结构无效');
    }
    return {
      title: plainText(group.title),
      entries: group.entries.map((entry) => {
        if (!isRecord(entry) || !plainText(entry.name) || !Array.isArray(entry.links)) {
          throw new Error('信源条目结构无效');
        }
        return {
          name: plainText(entry.name),
          summary: plainText(entry.summary),
          links: entry.links.flatMap((link) => {
            const [label, raw] = Array.isArray(link) ? link : [link?.label ?? link?.name, link?.url];
            const url = cleanUrl(raw);
            return url ? [{ label: plainText(label) || '打开链接', url }] : [];
          }),
        };
      }).filter(({ links }) => links.length),
    };
  }).filter(({ entries }) => entries.length);
}

export function parseIndex(data) {
  if (!isRecord(data) || typeof data.generatedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T/.test(data.generatedAt)
      || !Number.isFinite(Date.parse(data.generatedAt)) || !validDay(data.generatedAt.slice(0, 10))
      || !Array.isArray(data.days) || (data.archive !== undefined && !Array.isArray(data.archive))) {
    throw new Error('items.json 结构无效');
  }
  const seenDays = new Set();
  const seenItems = new Set();
  const days = data.days.map((day) => {
    if (!isRecord(day) || !validDay(day.day) || !Array.isArray(day.items) || seenDays.has(day.day)) {
      throw new Error('日报日期或条目数组结构无效');
    }
    seenDays.add(day.day);
    const items = day.items.map((raw) => {
      const item = indexedItem(raw, day.day);
      if (seenItems.has(item.id)) throw new Error('日报存在重复条目 ID');
      seenItems.add(item.id);
      return item;
    });
    return { day: day.day, items };
  }).sort((a, b) => b.day.localeCompare(a.day));
  const archived = (data.archive ?? []).flatMap((raw) => {
    if (seenItems.has(raw?.id)) return [];
    if (typeof raw?.at !== 'string' || !Number.isFinite(Date.parse(raw.at))) throw new Error('归档条目日期无效');
    const item = indexedItem(raw, siteDay(raw.at));
    seenItems.add(item.id);
    return [item];
  });
  const items = [...days.flatMap((day) => day.items), ...archived].sort((a, b) => b.day.localeCompare(a.day));
  return { generatedAt: data.generatedAt, days, items, sourceGroups: sourceGroups(data.sourceGroups) };
}

export function recent(items, generatedAt, days) {
  const end = Date.parse(siteDay(generatedAt));
  const start = end - (days - 1) * DAY;
  return items.filter((item) => {
    const date = Date.parse(item.day);
    return date >= start && date <= end;
  });
}

export function rollingPicks(items, generatedAt) {
  const picks = items.filter((item) => item.pick);
  const week = recent(picks, generatedAt, 7);
  return week.length >= 6 ? { days: 7, items: week } : { days: 14, items: recent(picks, generatedAt, 14) };
}

export function createReader({ agent, fetchImpl = fetch, limit, retries = 2, backoff = 250 }) {
  let count = 0;
  return {
    get count() { return count; },
    get remaining() { return limit - count; },
    async get(url, decode = (body) => body) {
      let problem = '请求预算已用完';
      for (let attempt = 0; attempt <= retries && count < limit; attempt += 1) {
        count += 1;
        try {
          const response = await fetchImpl(url, {
            headers: { 'User-Agent': agent }, redirect: 'error',
            signal: AbortSignal.timeout(20_000),
          });
          if (response.ok) return decode(await response.text());
          await response.body?.cancel();
          problem = 'HTTP ' + response.status;
        } catch {
          problem = '请求或响应解析失败';
        }
        if (attempt < retries && count < limit && backoff) {
          await new Promise((resolve) => setTimeout(resolve, backoff * 2 ** attempt));
        }
      }
      throw new Error(problem);
    },
  };
}

export async function readGuide(reader, id) {
  if (!validId(id)) throw new Error('无效条目 ID');
  return reader.get(SITE + '/items/' + id + '.md', (body) => {
    if (!/^\s*#\s+/u.test(body.replace(/^\uFEFF/, ''))) throw new Error('条目 Markdown 结构无效');
    return guideFromMarkdown(body);
  });
}
