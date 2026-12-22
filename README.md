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

- **Nex-IC-Flash 公布模拟电路设计和跨工艺迁移两项测试成绩** · 2026-12-21 · AI×模拟实践 · 模型团队 · 公开评测说明 · [本站](<https://analoghot.cn/items/694db98fb98c.html>) · [原文](<https://huggingface.co/nex-agi/Nex-IC-Flash>)

  Nex-AGI 报告 Nex-IC-Flash 在 Analog Design Bench 上得分 81.3，基座 Qwen3.8-Flash-Next 为 36.0。

- **2.44 GHz 分频器前仿正常，OpenSTA 却查出慢角差了 230 ps** · 2026-12-20 · 学习 · GitHub · 分数 N PLL 项目验证日志 · [本站](<https://analoghot.cn/items/ac7623c69976.html>) · [原文](<https://github.com/Manimohan05/SG13G2_2.4GHz_LC_VCO_FPLL/commit/826abd345beb4a35f74766aca5937d77580f4627>)

  团队在 PLL 前仿中使用零门延迟的行为级分频器。

- **版图几何没变，KLayout 为何把 MOS 电容识别成短接的晶体管？** · 2026-12-19 · 学习 · GitHub · Undine 修复及回归测试 · [本站](<https://analoghot.cn/items/3921a449a9c8.html>) · [原文](<https://github.com/kadomoto-lab/undine-eda/pull/86>)

  作者发现 IHP 参数化器件对齐网格时误删了 63/0 层的识别文字，可能导致 KLayout LVS 误认 MOS 电容或漏掉衬底接触。

- **用 EMX 与 Calibre PEX 联合后仿长走线** · 2026-12-18 · 学习 · Asuka 个人站 · 射频 IC 工程图解 · [本站](<https://analoghot.cn/items/dfacba03853b.html>) · [原文](<https://www.asuka002.com/index.php/2026/12/18/emx-calibre-co-simulation/>)

  对象是两个串联 CMOS 反相器之间的高层长走线，问题是在后仿中计入其电磁效应又不重做全芯片 EM。

- **gpt-6-astra 设计 T28 五管 OTA 的两条流程用时对照** · 2026-12-15 · AI×模拟实践 · AInalog 团队 · 五管 OTA 对照实验 · [本站](<https://analoghot.cn/items/c3295f8e283f.html>) · [原文](<https://ainalog-dev.github.io/AInalog/workflow/index.html>)

  AInalog 团队对照了用同一模型 gpt-6-astra 做五管 OTA 设计、迭代与五角仿真的两条流程：均基于远端 T28 PDK 和 Spectre，供电 0.9 V、负载…

- **GF180 带隙基准前仿达标，提取网表重跑后输出与温漂超限** · 2026-12-15 · AI×模拟实践 · 2AM Logic · GF180 带隙仿真对照表及验收说明 · [本站](<https://analoghot.cn/items/b1b45eca032f.html>) · [原文](<https://github.com/2AMLogic/gf180-bandgap/blob/83c660c2e3d97e350ad2ca56d80027425f3ed950/sim/postlayout-delta.md>)

  智能体使用 xschem、ngspice 与 klayout-tools 设计 GF180 带隙基准，并在 81 个对齐的电压与温度点上重跑原理图与提取网表。

- **大模型生成 SKY130 模拟版图：过标称仿真 77 份，失配后剩 39 份** · 2026-12-15 · AI×模拟实践 · AMS-LayoutBench · 作者预印本 · [本站](<https://analoghot.cn/items/12fd75f90933.html>) · [原文](<https://arxiv.org/abs/2612.24915>)

  Tianrun Gou 团队在 SKY130 上固定 18 份模拟与混合信号网表，让四个大模型智能体生成版图、自查并提交 GDSII，每个任务试三次；先查几何规则和提取后连通性，再…

- **Clay 模拟电路训练集：840 轮仿真轨迹可重建** · 2026-12-15 · AI×模拟实践 · Clay · 模拟电路训练集说明与数据清单 · [本站](<https://analoghot.cn/items/2b579e5a4dc8.html>) · [原文](<https://github.com/bzr2915/clay/blob/3f5bc3a0b92231ed677d69c8bdaaf06318bff5e8/benchmarks/analog_design/README.md>)

  Clay 给出面向两类任务的模拟电路数据：按规格与 gm/Id 估宽，以及依据仿真反馈选下一参数；覆盖 SKY130/GF180MCU、35 个拓扑、840 轮与 210 条轨迹，…

- **仿真未通过时，固定拓扑调参60例多修好20例** · 2026-12-15 · AI×模拟实践 · AnalogTriage · 作者预印本及开源实验 · [本站](<https://analoghot.cn/items/eecda98e4c49.html>) · [原文](<https://arxiv.org/abs/2612.23942>)

  Yundeng Li团队针对模拟电路仿真检查失败，让大模型智能体在调整器件参数、局部修改网表和重构拓扑间选择，覆盖电流镜、共源级、差分对和同相放大器。

- **AI 智能体复现六款放大器：指标难全达标，功耗最高达原文 33 倍** · 2026-12-14 · AI×模拟实践 · Microelectronics · 作者实验与 v1.1 工程记录 · [本站](<https://analoghot.cn/items/b2f8fdf6cdbd.html>) · [原文](<https://www.mdpi.com/3042-5344/2/4/18>)

  爱荷华州立大学团队用 Claude Opus 5 读图、提取指标和生成尺寸优化代码。

- **Spectre 批量优化目标字段写错，5120 点全记 −10000** · 2026-12-14 · AI×模拟实践 · Aspice · fasteval 作者复盘 · [本站](<https://analoghot.cn/items/c0045b952462.html>) · [原文](<https://github.com/JonathanLiu1401/Aspice/commit/cb83abfd7a459eefff6b7314a9e9248ff3f5f6eb>)

  作者复盘约 40 台主机、约 20 组搜索的 Spectre 批量仿真，排查优化结果失真问题。
<!-- picks:end -->

<!-- stats:start -->
近 7 天精选 5 条，这里列最新 12 条，全部见 [往期](daily/)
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
