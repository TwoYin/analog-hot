<img src="assets/logo.svg" width="56" height="56" alt="Analog Hot">

# Analog Hot · 模拟 IC 日报

为模拟与混合信号 IC 工程师整理工程实录、论文、AI×模拟实践、行业动态与学习资料。[网站](https://analoghot.cn/) · [English](README.en.md)

<!-- install:start -->
**订阅 · Claude Code** · 依次运行 `/plugin marketplace add TwoYin/analog-hot` 和 `/plugin install analog-hot@analog-hot`。  
**Codex** · [查看个人级和项目级安装](#给你的-agent-订阅)。  
**RSS** · [全部](https://analoghot.cn/rss.xml) · [精选](https://analoghot.cn/rss-pick.xml)
<!-- install:end -->

## 最近精选

<!-- picks:start -->
- **SKY130模拟多路器接入SPI：时序过关后遗留26处DRC违规** · 2026-12-22 · AI×模拟实践 · GitHub · 作者混合信号集成排错记录 · [本站](<https://analoghot.cn/items/597a4a73fbc9.html>) · [原文](<https://github.com/Indhumuraliraj/AI-Assisted_Mixed_Signal_VLSI_Design>)

  作者在SKY130工艺上将模拟多路器宏接入数字SPI控制逻辑，借助Claude Sonnet起草RTL并分析报错。

- **Virtuoso 里改参数被拒却像成功，Bridge 现在返回 Maestro 的报错原因** · 2026-12-22 · AI×模拟实践 · GitHub · 作者发布说明与实机测试范围 · [本站](<https://analoghot.cn/items/973d47b138d6.html>) · [原文](<https://github.com/Arcadia-1/virtuoso-bridge-lite/releases/tag/v1.1.3>)

  Arcadia-1 在 virtuoso-bridge-lite v1.1.3 中修复了自动化仿真容易误判的情况。

- **AI 的 OTA 版图过检，共模抑制比低 31 dB** · 2026-12-21 · AI×模拟实践 · BeyondDRC · 作者预印本图 6 与公开版图测试库 · [本站](<https://analoghot.cn/items/2c6b5da83076.html>) · [原文](<https://arxiv.org/abs/2612.35410>)

  在 SKY130A 上，9 个智能体为 30 个电路生成版图，270 次运行中 146 份通过基础验证，其中 94.5% 至少一项物理压力测试落后人工参考。

- **Nex-IC-Flash 公布模拟电路设计和跨工艺迁移两项测试成绩** · 2026-12-21 · AI×模拟实践 · 模型团队 · 公开评测说明 · [本站](<https://analoghot.cn/items/694db98fb98c.html>) · [原文](<https://huggingface.co/nex-agi/Nex-IC-Flash>)

  Nex-AGI 报告 Nex-IC-Flash 在 Analog Design Bench 上得分 81.3，基座 Qwen3.8-Flash-Next 为 36.0。

- **Claude 助 Magic 修正 IHP 肖特基二极管衬底提取** · 2026-12-21 · AI×模拟实践 · Magic · 版本记录与提取代码变更 · [本站](<https://analoghot.cn/items/d96103eea36d.html>) · [原文](<https://github.com/RTimothyEdwards/magic/releases/tag/8.3.718>)

  适配 IHP 开放 PDK（工艺设计套件）时，Magic 会改动 device 属性；Claude Opus 5.5 追到属性被重解析转换，并在回归测试中网表写出错误 .globa…

- **2.44 GHz 分频器前仿正常，OpenSTA 却查出慢角差了 230 ps** · 2026-12-20 · 学习 · GitHub · 分数 N PLL 项目验证日志 · [本站](<https://analoghot.cn/items/ac7623c69976.html>) · [原文](<https://github.com/Manimohan05/SG13G2_2.4GHz_LC_VCO_FPLL/commit/826abd345beb4a35f74766aca5937d77580f4627>)

  团队在 PLL 前仿中使用零门延迟的行为级分频器。

- **版图几何没变，KLayout 为何把 MOS 电容识别成短接的晶体管？** · 2026-12-19 · 学习 · GitHub · Undine 修复及回归测试 · [本站](<https://analoghot.cn/items/3921a449a9c8.html>) · [原文](<https://github.com/kadomoto-lab/undine-eda/pull/86>)

  作者发现 IHP 参数化器件对齐网格时误删了 63/0 层的识别文字，可能导致 KLayout LVS 误认 MOS 电容或漏掉衬底接触。

- **用 EMX 与 Calibre PEX 联合后仿长走线** · 2026-12-18 · 学习 · Asuka 个人站 · 射频 IC 工程图解 · [本站](<https://analoghot.cn/items/dfacba03853b.html>) · [原文](<https://www.asuka002.com/index.php/2026/12/18/emx-calibre-co-simulation/>)

  对象是两个串联 CMOS 反相器之间的高层长走线，问题是在后仿中计入其电磁效应又不重做全芯片 EM。
<!-- picks:end -->

<!-- stats:start -->
近 7 天精选 8 条，这里列最新 12 条，全部见 [往期](daily/)
<!-- stats:end -->

条目以网站为准，网站撤回后，下次同步会从本库删除。

## 给你的 Agent 订阅

### Codex

**个人级** · 浅克隆到临时目录，将 Skill 装入 `~/.agents/skills/`。

<!-- install-codex:start -->
```sh
( tmp="${TMPDIR:-/tmp}/analog-hot-$$"; mkdir -m 700 "$tmp" && { trap 'rm -rf "$tmp"' EXIT; git clone --depth 1 'https://github.com/TwoYin/analog-hot.git' "$tmp/repo" && mkdir -p "$HOME/.agents/skills" && cp -R "$tmp/repo/skills/analog-hot" "$HOME/.agents/skills/"; } )
```
<!-- install-codex:end -->

**项目级** · 先克隆本库，然后在你自己的项目根目录运行以下命令。将 `/path/to/analog-hot` 换成你克隆本库的位置。

```sh
mkdir -p .agents/skills && cp -R "/path/to/analog-hot/skills/analog-hot" .agents/skills/
```

然后在 Codex 里输入 `$analog-hot`，例如问「最近有什么 LDO 设计的论文或工程实践？」查询脚本需要 Node.js 20 或更新版本。

### Claude Code

在 Claude Code 中运行上方订阅区的两条命令，先添加市场，再安装插件。已克隆本库时，可在本库目录用一行命令安装。

```sh
claude plugin marketplace add "$PWD" && claude plugin install analog-hot@analog-hot
```

**任意能读网页的 Agent** · 复制这段提示词到每日任务。

> 每天读取 https://analoghot.cn/llms.txt，从公开条目索引 https://analoghot.cn/items.json 取精选。以索引的 generatedAt 对应的北京时间日期为准，按日倒序查看近 7 个日历日（含当天）内 pick 为 true 的条目，不足 6 条时扩到 14 天，最多给 12 条。按需读 https://analoghot.cn/items/条目ID.md 的「导读」与「来源」。用我的语言逐条给出短导读、本站链接和原文链接。查不到的条目或细节请明确说明。导读是转述，数字以原文为准。

## RSS

[全部](https://analoghot.cn/rss.xml) · [精选](https://analoghot.cn/rss-pick.xml) · [AI×模拟实践](https://analoghot.cn/rss-ai.xml) · [论文](https://analoghot.cn/rss-paper.xml) · [学习](https://analoghot.cn/rss-learn.xml)

## 优质信息源

[按方向浏览研究者、作者和机构](SOURCES.md)。

## 往期

[按日期查看收录条目](daily/)。

## 参与

欢迎在本库 Issues 推荐信源、纠正内容或申请撤回。作者可申请撤下自己的内容。见 [参与指南](CONTRIBUTING.md)。

## 许可

代码采用 [MIT](LICENSE)。标题与导读 © Analog Hot，采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。原文版权归原作者，本库只给链接。
