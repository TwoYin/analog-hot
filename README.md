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
- **版图提取后三个角都能锁，为什么还要再看载波相位？** · 2026-12-30 · AI×模拟实践 · GitHub · 作者仿真记录 · [本站](<https://analoghot.cn/items/1736f5a946b7.html>) · [原文](<https://github.com/mattvenn/ihp-433-qpsk/blob/363e5cb568ad22aa8d2081558e109a3007c2cda8/STATUS.md>)

  Matt Venn 的 433.92 MHz QPSK 项目里，Claude Code 编写并运行仿真脚本。

- **REY\_PLL 从 128 MHz 回到 512 MHz，版图后仿怎么验锁？** · 2026-12-30 · AI×模拟实践 · GitHub · 作者仿真记录 · [本站](<https://analoghot.cn/items/f3418780edf9.html>) · [原文](<https://github.com/wulffern/rey_pll_sky130a/blob/ad0e97b302509e8c63fc054ffa66c59f0970ec35/sim/REY_PLL/README.md>)

  Wulff 的 REY\_PLL 早期由 Claude Code 画原理图、写版图脚本并跑仿真，提取后曾降到 128 MHz。

- **六个模块各跑 200 次失配仿真，哪些角还没覆盖？** · 2026-12-30 · AI×模拟实践 · GitHub · 作者仿真记录 · [本站](<https://analoghot.cn/items/fcec0fc52a27.html>) · [原文](<https://github.com/Manimohan05/SG13G2_2.4GHz_LC_VCO_FPLL/blob/636b47afd6c26c59f6e1c0a0b2e293dd0a2da61e/README.md>)

  Moratuwa 团队用 ngspice 对 2.4 GHz 分数 N PLL 的六个模块分别做 200 次失配仿真。

- **Circuito 新版扩展厂商 SPICE 模型支持并补上 MOSFET 体二极管** · 2026-12-30 · AI×模拟实践 · GitHub PR · [本站](<https://analoghot.cn/items/1a2264288118.html>) · [原文](<https://github.com/getnodalia/circuito/pull/96>)

  电路仿真工具 Circuito 的下一版本汇总 PR，此前无法读取多种厂商 SPICE 模型且 MOSFET 缺少体二极管建模。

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
<!-- picks:end -->

<!-- stats:start -->
近 7 天精选 9 条，这里列最新 12 条，全部见 [往期](daily/)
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
