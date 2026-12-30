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
- **Claude Code 画的串联电阻阵列，末端到底接上了吗？** · 2026-12-30 · AI×模拟实践 · Ananth Chellappa · [本站](<https://analoghot.cn/items/3195796ffc9e.html>) · [原文](<https://xschem.blogspot.com/2026/12/nb1-is-not-nb1-how-bussed-instance.html>)

  作者检查 SKY130 电流基准中的串联电阻。

- **从电容阵列到比较器回踢，开源手册拆解 ADC 版图检查** · 2026-12-29 · AI×模拟实践 · GitHub 主题检索 · [本站](<https://analoghot.cn/items/73feaec1b20a.html>) · [原文](<https://github.com/ai4icer/ic-agent-skills>)

  ai4icer 为设计助手整理了模拟、射频和版图检查步骤。

- **analog-agents 把折叠共源共栅运放的规格写进仿真流程** · 2026-12-29 · AI×模拟实践 · GitHub 主题检索 · [本站](<https://analoghot.cn/items/3fb4aa2a0c5a.html>) · [原文](<https://github.com/Arcadia-1/analog-agents>)

  设计者把增益等指标写进规格文件，再让智能体比较拓扑、审查网表，最后接入 Virtuoso 和 Spectre 做多工况验证。

- **让智能体多试几轮，芯片设计就更可靠吗？** · 2026-12-28 · 论文前沿 · arXiv 主题检索 · [本站](<https://analoghot.cn/items/76625d8b51f9.html>) · [原文](<https://arxiv.org/abs/2612.44367>)

  这篇综述比较了智能体在硬件代码生成、验证和物理设计等环节的用法。

- **StrongARM 比较器换成镜像布局，仿真失调从 32 mV 降到 0.5 mV 以下** · 2026-12-27 · 学习 · Ananth Chellappa · [本站](<https://analoghot.cn/items/b4e43cf40eae.html>) · [原文](<https://xschem.blogspot.com/2026/12/comparator-offset-can-depend-on-layout.html>)

  作者对提取后的版图做仿真，发现锁存器两侧节点电容不对称会改变判决时刻。

- **scitex-eda 用四种模拟电路测试从规格到版图的流程** · 2026-12-25 · AI×模拟实践 · GitHub PR · [本站](<https://analoghot.cn/items/a3d632b4cb7b.html>) · [原文](<https://github.com/scitex-ai/scitex-eda/pull/1>)

  在 SKY130 工艺上，团队用环形振荡器、发送驱动器、时钟判决器和电荷泵测试自动设计流程。

- **故意断开一根线，Undine 验证两种 LVS 都能报错** · 2026-12-25 · AI×模拟实践 · GitHub · 作者标准单元测试记录 · [本站](<https://analoghot.cn/items/0044dedb61a4.html>) · [原文](<https://github.com/kadomoto-lab/undine-eda/pull/94>)

  Undine 团队用一个反相器驱动可复位触发器。

- **SKY130A 上的 5 Gb/s SerDes，如何核查发射机、高速 I/O 和供电网络？** · 2026-12-25 · AI×模拟实践 · GitHub · 作者工程仓库与物理验证记录 · [本站](<https://analoghot.cn/items/c2a4d38c895f.html>) · [原文](<https://github.com/whitedeerpro-arch/serdes_sky130>)

  whitedeerpro-arch 公布 SKY130A 1.8 V 双速率 SerDes。

- **用静电能训练神经算子，自动调整 ADC 电容阵列布线** · 2026-12-25 · 论文前沿 · arXiv 主题检索 · [本站](<https://analoghot.cn/items/29c46f258c8a.html>) · [原文](<https://arxiv.org/abs/2612.41230>)

  作者以静电能为训练目标，无需预先标注电容值。

- **LLM 编码代理在 Cadence Virtuoso 完成 SKY130 全定制 SRAM 设计** · 2026-12-24 · AI×模拟实践 · GitHub repository README · [本站](<https://analoghot.cn/items/41fe26a99a05.html>) · [原文](<https://github.com/krishmehtagit/llm-agent-sram-sky130>)

  这是一个研究工件：让 OpenAI Codex 编码代理在 Cadence Virtuoso/Spectre/PVS/Quantus 商用流程中仅靠脚本操作，完成 SKY130 工…

- **用 Astra 和 Claude Code 复现 65 nm 噪声整形 SAR ADC，打开瞬态噪声后只比目标多 0.01 位** · 2026-12-24 · AI×模拟实践 · GitHub · 作者工程记录与仿真结果 · [本站](<https://analoghot.cn/items/3af052c44fae.html>) · [原文](<https://github.com/why250/JSSC2021-AI-Driven-NS-SAR-ADC-Reproduction>)

  why250 记录用 GPT-6.3 Astra 和 Claude Code 从原理图到版图、后仿复现 JSSC 2021 噪声整形 SAR ADC 的过程，未单列两个模型的贡献。

- **Magic 扩展 KLayout 参数化单元导入与提取，Claude 排查参数丢失误报** · 2026-12-24 · AI×模拟实践 · Magic · 版本变更日志 · [本站](<https://analoghot.cn/items/326b1d5c6aad.html>) · [原文](<https://github.com/RTimothyEdwards/magic/releases/tag/8.3.720>)

  Magic 8.3.720 提供按器件编写的导入与提取过程，允许在从 GDS 导入 KLayout 参数化单元时调整属性，并通过 Tcl 和 Magic 命令定制提取记录。
<!-- picks:end -->

<!-- stats:start -->
近 7 天精选 17 条，这里列最新 12 条，全部见 [往期](daily/)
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
