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
- **让 Codex 在 Virtuoso 复现电流复用运放，跑完 55 nm 的 27 组 PVT** · 2026-12-12 · AI×模拟实践 · 小红书 · 作者工程实录 · [本站](<https://analoghot.cn/items/9a0322f07874.html>) · [原文](<https://www.xiaohongshu.com/explore/6b016d8b0000000023012438>)

  小红书作者用 Virtuoso-bridge-lite 和 Analog Canvas 接入 Codex，将一款原用 180 nm 工艺的电流复用运放移到 55 nm。

- **Magic 用 Claude 改写电阻提取代码，解除器件四端限制** · 2026-12-12 · AI×模拟实践 · Magic 8.3.715 发布说明与作者代码提交 · [本站](<https://analoghot.cn/items/2749c095afc2.html>) · [原文](<https://github.com/RTimothyEdwards/magic/releases/tag/8.3.715>)

  Magic 维护者 RTimothyEdwards 在 8.3.715 的更新记录中说明，他用 Claude Opus 5.5 修改模拟版图寄生电阻提取模块 extresist。

- **张托肯用四个模型做闭环 VCO ADC，公布从初版到后仿的工程分工** · 2026-12-11 · AI×模拟实践 · 作者项目报告 · [本站](<https://analoghot.cn/items/4ccc29f556e7.html>) · [原文](<https://vco-dsm.tokenzhang.com/report.html>)

  张托肯公开一颗 SKY130A 二阶连续时间闭环 VCO ΔΣ ADC 的设计过程。

- **AI 协作模板让模拟电路设计跨对话续作** · 2026-12-11 · AI×模拟实践 · GitHub · 作者工程记录 · [本站](<https://analoghot.cn/items/060e522204e4.html>) · [原文](<https://github.com/LouiShark/engineering-os-skeleton>)

  面向 AI 辅助模拟电路设计的协作模板，解决换对话后规格、进度与验收标准断档的问题；它把实现与复核分给不同角色，交接时记录证据和下一步，收尾沉淀可复用经验。

- **电容-闪存学习芯片SPICE首稿：电路精度90%，失配下62%** · 2026-12-11 · AI×模拟实践 · GitHub PR · [本站](<https://analoghot.cn/items/649c588652be.html>) · [原文](<https://github.com/leolion1993/Deep_Learning_From_Scratch/pull/3>)

  针对电容存权重、闪存单元做乘加的模拟学习芯片，该PR用ngspice和开源SkyWater 130 nm模型做了突触、神经元列和直连两层网络的晶体管级仿真并估算面积。

- **用 Simulink 搭电路模型，核对不同搭法的结果** · 2026-12-11 · AI×模拟实践 · GitHub · 作者工程记录 · [本站](<https://analoghot.cn/items/c99e603de54f.html>) · [原文](<https://github.com/LouiShark/powerful-matlab-simulink-skill>)

  这套建模规则让 AI 用 Simulink（系统仿真工具）在架构阶段检查 ADC（模数转换器）的采样时序、PLL（锁相环）的环路响应。

- **Agent 搭 StrongARM 比较器：工程师选管尺寸和版图，六个仿真点通过** · 2026-12-10 · AI×模拟实践 · 知乎作者实录 · [本站](<https://analoghot.cn/items/2c2f71b2d0de.html>) · [原文](<https://zhuanlan.zhihu.com/p/2103848046878529509>)

  Agent 参与搭建了 65 nm 工艺下的 1 GHz StrongARM 比较器：工程师从三套器件尺寸中选定方案，Agent 负责生成原理图并配置 Maestro。

- **SABLE 用最差 PVT 角验收运放，11 个模型只有 4 个通过** · 2026-12-10 · AI×模拟实践 · SABLE 作者报告 · [本站](<https://analoghot.cn/items/84bd669f2e5c.html>) · [原文](<https://arxiv.org/abs/2607.03701>)

  作者用 Virtuoso、Maestro 和 Spectre 测 20 GHz LC-VCO 和全差分两级运放。

- **Moratuwa 团队公开 2.4 GHz 分数 N PLL，单独复核 LC VCO 的后仿调谐范围** · 2026-12-10 · 学习 · UNIC-CASS · 作者工程记录 · [本站](<https://analoghot.cn/items/7539b3217bbb.html>) · [原文](<https://github.com/Manimohan05/SG13G2_2.4GHz_LC_VCO_FPLL/blob/dd4be9d800bd5c466d709e9b814459eb9a9308cf/README.md#pex_vco>)

  团队在 IHP SG13G2 上实现带电荷泵和 ΔΣ 分频控制的分数 N PLL，为交叉耦合 LC VCO 自建 4 nH 片上电感的 EM 模型。

- **异步 SAR ADC 晚一拍，ENOB 也可能正常。张托肯公开分块验证流程** · 2026-12-10 · AI×模拟实践 · GitHub 作者验证指南 · [本站](<https://analoghot.cn/items/530fda5a168f.html>) · [原文](<https://github.com/Arcadia-1/ams-skills>)

  作者将 SAR ADC 拆成比较器、自举开关、CDAC、SAR 逻辑和顶层五套 Spectre X 测试台。

- **SiliCAD 修完 65 nm 运放的 13 项 DRC 违规，再跑 12 个后仿测试台** · 2026-12-10 · AI×模拟实践 · SiliCAD · 作者项目演示 · [本站](<https://analoghot.cn/items/9e61fd47c65e.html>) · [原文](<https://silicad.github.io/>)

  Demo 04 从现有运放版图入手。

- **同一道两级 OTA 题，ALIA 接入 ngspice 反馈后从 2/15 到 15/15 通过** · 2026-12-10 · AI×模拟实践 · GitHub 作者实验记录 · [本站](<https://analoghot.cn/items/a76a3fb60d81.html>) · [原文](<https://github.com/m-nawito/ALIA#icm-2026-extension-the-two-stage-ota-task>)

  Moustafa Nawito 在 GF180MCU 的两级 Miller 补偿 OTA 上对比一次生成和仿真反馈。
<!-- picks:end -->

<!-- stats:start -->
近 7 天精选 18 条，这里列最新 12 条，全部见 [往期](daily/)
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
