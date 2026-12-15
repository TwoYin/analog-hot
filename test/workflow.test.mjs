import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const workflow = await readFile(new URL('../.github/workflows/sync.yml', import.meta.url), 'utf8');

test('定时同步保留主时刻，备用时刻均避开整点', () => {
  const schedule = /^  schedule:[ \t]*\r?\n((?:^ {4}[^\r\n]+\r?\n|^\r?\n)*)/m.exec(workflow);
  assert.ok(schedule, '缺少 schedule 段');
  const crons = schedule[1].split(/\r?\n/).map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#')).map((line) => {
      const cron = /^- cron:\s+(?:'([^']+)'|"([^"]+)"|([^'"][^#]*?))(?:\s+#.*)?$/.exec(line);
      assert.ok(cron, '无法读取 cron 条目');
      return (cron[1] ?? cron[2] ?? cron[3]).trim();
    });
  assert.ok(crons.length >= 2);
  assert.equal(crons[0], '40 1 * * *');
  for (const cron of crons) assert.doesNotMatch(cron.split(/\s+/)[0], /^0+$/);
});

test('定时同步保留仓库变量开关', () => {
  assert.match(workflow, /^    if: github\.event_name != 'schedule' \|\| vars\.SYNC_ENABLED == 'true'\r?$/m);
});

test('没有暂存区改动就退出，跳过提交', () => {
  assert.match(workflow,
    /^          git add -A\r?\n          if git diff --cached --quiet; then\r?\n            exit 0\r?\n          fi\r?\n(?:^ {10}[^\r\n]+\r?\n)*?^          git commit /m);
});
