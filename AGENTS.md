# Analog Hot 维护说明

本库将 Analog Hot 网站的公开条目与信源目录同步到 GitHub，并提供可独立安装的 Agent Skill。使用 Node.js 20+ 和原生 ES 模块。

- `scripts/sync.mjs` 生成 README 中的精选和统计、`daily/`、`SOURCES.md`、`data/` 及 Skill 内的 `data-config.json`。由同步脚本更新生成文件，保留 README 的手写部分。
- `skills/analog-hot/` 是可独立复制的 Agent Skill。查询与同步共享其中的公开数据解析和安全过滤。
- `npm test` 离线运行虚构夹具。需要更新公开数据时运行 `npm run sync`。
- 数据以网站出口为准，按最新索引应用撤回。公开产物只取公开索引、公开单条导读和公开信源元数据。
- GitHub Actions 每天 UTC 01:40 同步，另有 UTC 03:17、06:47、13:23 三个备用时刻。数据没变就不提交。定时同步由仓库变量 `SYNC_ENABLED=true` 启用。手动触发可单独运行。
