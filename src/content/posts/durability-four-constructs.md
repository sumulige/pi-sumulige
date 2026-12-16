---
title: 耐久性的四构念解构：从“疲劳抵抗”到可诊断表盘
summary: 基于 Meixner (2025) 框架拆分耐久性、疲劳性、重复性与韧性四项独立生理表盘，建立场测协议与训练分流方案。
date: '2026-08-13'
tier: flagship
category: research
topic: 运动生理
tags:
  - Durability
  - Physiology
  - Cycling
isNew: false
draft: false
readingMinutes: 28
wordCount: 9347
githubPath: src/content/posts/durability-four-constructs.md
canonicalSource: obsidian
---
> 作者：@sumulige · 运动科学解读
> 证据框架：STROBE 观察性综合 + Meixner 2025 概念综述
> 叙事模式：B（决策紧迫感）· 母比喻：四块独立表盘
> 以下建议不用于医疗诊断；如有伤病史，请先与医生或持证专业人员确认。

# 摘要

环赛第三座爬坡功率从 5.4 掉到 5.0 W/kg，问题可能不在 FTP，而在重复性、疲劳性或耐久性的混淆。本文按 Meixner 2025 框架拆开四构念，给出测量协议与训练分流，帮教练和进阶车手把疲劳抵抗从一句口号变成可诊断的表盘。

---

## 关键结论（先看这里）

**这篇给谁用**

- 有功率计或心率带的竞赛级耐力运动员（骑行、跑步、铁三、越野）
- 需要诊断「新鲜状态很强、比赛后半程掉链子」的教练
- 准备环赛、马拉松、多日赛或高温赛事的运动员

**不适合**

- 刚开始系统训练、尚未建立 FTP 或临界速度基线的入门者
- 只关心单次实验室 VO₂max 数值、不参赛的纯健身用户

**核心结论**

比赛日表现不只看发动机排量（VO₂max）、油耗（效率）和转速上限（阈值）。Meixner 等人（2025）在 *Journal of Applied Physiology* 上把经典三因素之后的空间拆成四块独立表盘：**耐久性、疲劳性、重复性、韧性**。它们不可互换，也不应合并成单一的「疲劳抵抗分数」。

**条件分流**

- 目标赛事是 **马拉松、铁三 TT、100 km 计时** → 优先查 **耐久性**（内外负荷 decoupling、MHIT 下移）
- 目标赛事是 **环赛、多日越野、含多次短间歇的公路赛** → 优先查 **重复性** + **疲劳性**
- 目标赛事含 **高温、高海拔、超马、睡眠剥夺** → 应优先单独查 **韧性**
- 若四构念混谈、只加 FTP 间歇 → 可能练错维度，浪费赛季窗口

**四构念一句话**

- **耐久性**：同一场比赛里越骑越慢，HR 漂移、阈值下移——马拉松后半程、4 h 骑行后的 20 min TT。
- **疲劳性**：连续跟进攻、没有真正休息，短 efforts 越来越软——环赛乱战、越野技术段连击。
- **重复性**：休息 10 min 后仍做不出第二、第三次峰值——环赛每日关键爬坡、赛艇 heats。
- **韧性**：热、渴、高海拔、睡不够时表现断崖——铁三炎热赛道、高原环赛、超马夜间段。

**决策树怎么用**

先看目标赛事时间结构与扰动类型，再选测试（见上文 Mermaid 图）。多数业余车手赛季内只需深测 2 个构念：铁三选手 durability + 韧性；环赛爱好者 repeatability + fatigability。不要四个全测——每个预负荷测试都是一次高负荷日。

---

## 一个教练经常问我的场景

你是否也遇到过这样的运动员：新鲜状态下 20 分钟能稳在 320 W（约 5.0 W/kg），数据漂亮，你也据此排了阈值课。但到了环赛第三座 8 分钟爬坡，第一座 5.4 W/kg，第二座 5.2 W/kg，第三座只剩 5.0 W/kg。心率从 92% 最大心率漂到 96%，踏频还被迫降了两转。

你会先怀疑什么？加 FTP 间歇？加 VO₂max？还是认定「他耐力不够，多骑 Zone 2」？

接下来这篇文章会告诉你：这 0.4 W/kg 的落差，可能对应四构念里完全不同的短板。诊断错了，训练处方就会整季跑偏。

```mermaid
flowchart TD
  start[比赛后半程掉功率] --> q1{同赛日多次\n近最大努力?}
  q1 -->|是| q2{恢复 10min 后\n能否回到 95% 峰值?}
  q1 -->|否 连续输出| q3{HR/配速 decoupling\n或 MHIT 下移?}
  q2 -->|否| rep[优先查重复性]
  q2 -->|是| fat[优先查疲劳性\n连续负荷衰减]
  q3 -->|是| dur[优先查耐久性]
  q3 -->|否| q4{高温/高原/脱水?}
  q4 -->|是| res[优先查韧性]
  q4 -->|否| classic[回到三因素\nVO2max/阈值/效率]
```

---

## 经典三因素为什么不够

Joyner 和 Coyle（2008）把耐力表现拆成 VO₂max、乳酸阈值和运动经济性。这个框架在实验室里解释了大部分个体差异，也统治教练教育近二十年。VO₂max 是 cardiorespiratory 上限，通常 55–80 ml·kg⁻¹·min⁻¹ 区分业余与精英；阈值决定你能以多大比例 VO₂max 持续做功；经济性（ gross efficiency 约 20–25%）决定同样代谢成本下能输出多少瓦特。

Joyner 在 1991 年的马拉松建模就暗示：除了这三个变量，**late-race slowdown** 无法完全被解释——但当时缺乏场测工具去量化。三十年后，功率计和大型马拉松 数据库才让这个缺口变成可测量问题。

问题在于：这三个指标几乎都在**新鲜、标准化**条件下测得。休息充分、碳水充足、温度适宜。真实比赛是另一套系统——三小时累积 2500 kJ 后，功率-持续时间曲线整体下移；马拉松 25 km 后内外负荷开始 decoupling；环赛连续十天，每天还要在集团里多次响应进攻。

Clark 等人（2019）在 *Journal of Applied Physiology* 跟踪长时间骑行中的功率-持续时间关系，证明 CP 和 W′ 不是固定常数——糖原状态、骑行时长、碳水摄入都会让曲线整体下移或变陡。这意味着：你在赛季初测的 FTP，到了比赛第 4 小时可能已经不是同一条阈值线。三因素模型默认「阈值是稳定的」，场测数据并不完全支持这个假设。

Jones（2023）把「生理韧性」推为第四维度，方向是对的。但 Meixner 等人（2025）指出：durability、fatigability、repeatability、resilience 在文献里长期混用，正在从独立构念退化成「第四维度」的同义词。Peeters 等人（2025）在公路赛 simulation 综述里列出的协议五花八门——有的只骑 2 h Zone 2，有的加入随机进攻，有的完全忽略营养——结果就是同一运动员在不同 lab 的「durability 分数」无法横向比较。

对教练来说，混用一个词等于四块表盘叠在一起——你看不清哪块在报警。更麻烦的是，训练软件开始把「疲劳后功率曲线」打包成一个 KPI，运动员和教练都以为自己在练「第四维度」，实际上可能只在练其中一块。

我的理解是：三因素回答「这台发动机在静态测试里有多强」；四构念回答「比赛日表盘在扰动下还能读多少」。把四构念拆清楚，不是学术洁癖，是为了让赛季里有限的 8–12 周专项期打在真正的短板上。

**功率计能看到的与看不到的**

功率计擅长纵向追踪：同一运动员 8 周后 5 min 预负荷衰减是否缩小。它不擅长直接测量 VO₂max、毛细血管密度、糖原浓度。四构念里，**疲劳性**和**重复性**可以用 MMP 曲线部分代理；**耐久性**需要结合 HR drift、decoupling 或 MHIT 模型；**韧性**需要叠加环境或主观量表。不要把 WKO/Intervals 的单一「durability 曲线」当成 Meixner 四构念的全部——那通常只是 fatigue 后 PD 下移的投影。

![图1：耐力运动四构念概念图——定义、典型赛事与测量方向](/images/posts/durability-four-constructs/figure1_four_constructs_zh.webp)

Meixner 等人（2025）在讨论部分列出四构念**不应混淆**的典型误判：把 repeatability 测成 fatigability（恢复窗口过长）；把 fresh FTP 当成 durability；把常温表现当成 resilience；把 Jones（2023）的 umbrella resilience 当成四个构念的替代品。论文呼吁运动专项化测试——马拉松的 decoupling 协议不能直接套到环赛，赛艇 heats 的 repeatability 窗口与公路赛进攻间隔不同。

下面分构念展开：定义、证据、测量边界、训练含义。

---

## 耐久性：长时间维持副最大输出

**定义**：长时间运动中，生理特征随时间渐进恶化的抵抗能力——表现为 cardiac drift、MHIT（中-Heavy 强度过渡点）下移、跑步经济性下降、糖原耗竭后的阈值漂移（Meixner et al., 2025；Maunder et al., 2021）。

Maunder 等人（2021）在 *Sports Medicine* 把 durability 推入运动员画像核心：**同一 FTP 的两个车手，decoupling 不同，马拉松完赛可差 20 分钟以上**。Hunter 等人（2025）进一步讨论 durability 的方法学——如何用 field data 标准化预负荷与复测窗口，避免 lab 与赛场脱节。这些工作共同指向：durability 不是「感觉还能骑」，而是可操作的指标。

**典型赛事**：马拉松、100 km 计时、长距离铁三骑行段、固定配速的越野跑。

**关键证据**

Smyth 等人（2022）分析了 82,303 名马拉松跑者的内外负荷比（心率相对最大心率 ÷ 配速相对临界速度）。全程 decoupling 均值 1.16±0.22，平均在 25.2 km 首次超过 1.025。低 decoupling 组（<1.1，占 34.5%）完赛 217.3 min，相对临界速度 88±6%；高 decoupling 组（≥1.2，占 32.8%）完赛 238.5 min，仅 82±7% CS——相差 21 分钟。把 decoupling 纳入预测模型后，误差从 6.45% 降到 5.16%。

Stevenson 等人（2022）在实验室让 12 名训练有素骑行者先骑 240 min（65% VO₂peak），再测 MHIT。预负荷后过渡点功率显著低于新鲜状态——这是耐久性在骑行里的直接生理证据。

Gallo 等人（2024）进一步显示：MHIT 在长时间骑行中的下移呈**非线性**，前 90 min 变化较小，之后加速——这解释了为什么很多运动员「前 2 h 感觉还行，后面突然骑不动」。Rothschild 等人（2025）报告，用 readily available 的 decoupling 标记可以预测 MHIT durability，意味着未来日常训练文件或许能无实验室地追踪这一项，但尚未成为行业统一标准。

**机制简述**

耐久性涉及的生理链条包括：cardiac drift（每搏量下降、心率代偿）、VO₂ slow component 上升、糖原耗竭导致阈值漂移、神经肌肉传导速度下降、跑步/骑行经济性恶化。Meixner 强调：耐久性不是单一代谢问题，而是多系统整合。碳水策略（Clark 2019）能部分缓曲线线下移，但无法消除——这仍是长距离赛事必须面对的物理约束。

Mateo-March 等人（2025）在职业车手场测中发现 durability 存在**性别差异**：同样累积做功下，男女功率衰减模式不同。教练在女子车队套用男子 kJ·kg⁻¹ 阈值时，需要保留安全边际，不能机械复制。

![图2：马拉松耐久性三分组——decoupling 与完赛时间（Smyth 2022）](/images/posts/durability-four-constructs/figure5_marathon_decoupling_bar.webp)

![图3：耐久性场测协议时间线——90 min 以上预负荷 + 复测](/images/posts/durability-four-constructs/figure3_durability_protocol_timeline.webp)

**和疲劳性的边界**：耐久性看的是**连续、相对稳态**的副最大输出随时间下滑；中间没有「下车恢复」的窗口。一次 4 h 骑行后立刻做 5 min 全力，测的主要是耐久性；若中间插入 15 min 轻松骑再测，重复性成分就会混进来。

---

## 疲劳性：连续负荷下的衰减速率

**定义**：在**无恢复或恢复极短**的连续任务中，接近时段最大平均功率（MMP）的输出能维持多久、衰减多快（Muriel et al., 2022；Meixner et al., 2025）。注意：这里的「疲劳性」是运动科学构念，不是运动员口头说的「今天感觉很疲劳」。

Enoka 和 Duchateau（2016）区分 performance fatigability 与 perceived fatigability——前者是客观输出下降，后者是主观费力感。Meixner 框架聚焦前者，但教练需要区分：RPE 飙升而功率未降，可能是 perceived fatigability 升高，不一定是 fatigability 构念意义上的性能衰减。

**典型赛事**：公路赛乱战、起伏越野、需要连续跟进攻的长爬坡段。

**关键证据**

Spragg 等人（2024）让 14 名职业车手在三种状态下做功率剖面测试（15 s、3 min、12 min 全力）：新鲜状态；低强度预负荷（约 2000 kJ，<70% CP）；高强度预负荷（5×8 min @105–110% CP，总做功略少）。结果：高强度预负荷后，1 s 功率下降 1.57 W·kg⁻¹、15 s 下降 1.47 W·kg⁻¹；低强度预负荷仅 0.56 和 0.29 W·kg⁻¹。3 min 功率在两种预负荷下均约降 0.17 W·kg⁻¹，但短爆发差异巨大。

这说明：**预负荷强度**比累积总做功更能预测短 efforts 的衰减——总 kJ alone 不够描述「疲劳性」。

Spragg 等人（2023）跟踪职业车手整个赛季：阈值下骑行时间占比与 fatigability 改善相关。不是「骑得越多越好」，而是**低强度量的质量与分布**——Meixner 引用这一脉络，指出赛季中 fatigability 会随训练负荷调制，赛季初和赛季末的同一测试协议可能读出不同结果。

Muriel 等人（2022）用 20/30/40 kJ·kg⁻¹ 标准化预负荷，比较 MMP 衰减百分比——这是 fatigability 最常被引用的操作化之一。职业与世界巡回赛车手需要更大累积做功才出现显著衰减；U23 车手在 1000 kJ 即可看到 ≤12 min efforts 下滑（Leo et al., 2021，引自 Meixner 综述链）。**等级分层**是解读 fatigability 数字的前提：70 kg 业余爱好者 30 kJ·kg⁻¹（2100 kJ）后的 5 min 衰减 15%，与 67 kg 职业车手 45 kJ·kg⁻¹ 后衰减 5%，可能代表不同层级的「好」。

**机制简述**

Fatigability 驱动因素包括：代谢物积累（H⁺、Pi）、底物耗竭、神经肌肉传导效率下降、中枢疲劳。Black 等人（2017）在不同强度域内展示 cycling fatigue 的多因素性——没有单一「乳酸阈值」能解释所有衰减形态。

![图4：预负荷强度对功率衰减的影响——Spragg 2024，n=14 职业车手](/images/posts/durability-four-constructs/figure2_fatigability_decline_bar.webp)

**和重复性的边界**：疲劳性测的是**任务内**衰减，不允许充分恢复。一个运动员可以在 3 h 连续骑行中功率衰减慢（低疲劳性），却在 10 min 恢复后仍无法复现 5 min 峰值（低重复性）。Meixner 原文强调：两者需要分开评估。Peeters 等人（2025）提醒：若 simulation 里 recovery 窗口过长，测到的其实是 repeatability 而非 fatigability——协议设计决定你读到哪块表盘。

---

## 重复性：恢复后复现峰值的能力

**定义**：在多次近最大努力之间，经过被动或低强度恢复后，能否再次达到接近 MMP 的输出（Meixner et al., 2025）。核心是**恢复动力学**：乳酸清除、糖原再合成、神经肌肉功能恢复、激素代谢恢复。

Meixner 引用 cross-country skiing heats 与 track cycling 分段赛：恢复窗口从 30 min 到数小时不等，repeatability 的「好」没有 universal  cutoff，必须对标项目。环赛 GC 车手在 rest day 后能否在 queen stage 再次输出 95% 5 min MMP，是 repeatability 的宏观版本；单日三次爬坡则是微观版本。

**典型赛事**：环法式多日赛、赛艇/短道速滑 heats、越野滑雪 sprint 淘汰赛、含多次 5–8 min 爬坡的公路赛。

**关键证据**

Peeters、Barrett 和 Podlogar（2025）综述指出：公路赛 simulation 必须包含 realistic preload、营养策略和随机强度，否则实验室重复性测试无法预测赛场。这与 Meixner 对「生态效度」的强调一致。

Almquist 等人（2023）跟踪国家队员从 junior 到 senior 的 8 年数据：durability 与 repeatability 随训练年限和比赛经验共同成熟——不是 VO₂max 单独驱动。

越野滑雪 sprint 淘汰、赛艇 heats、场地计时分段赛，都是 repeatability 的极端场景：Meixner 引用 Muriel 与 Valenzuela 系列，强调**恢复窗口长度**必须匹配项目——30 s 组间恢复测到的是无氧恢复能力，10 min 恢复更贴近公路赛进攻间隔。

**配速策略的干扰**

Repeatability 还受战术影响： heats 里不必每趟拉满，排名晋级即可。场测时若运动员「保留」，会高估 repeatability。教练需要约定：测试课的目标是**标准化最大努力**，不是模拟比赛聪明骑。

**执教误区（个人判断 1）**：我看到很多教练把「第三座坡掉功率」一律归为「耐力不够」。若同一赛日里，进攻后 10 min 内功率能回到 95% 以上，但 3 h 后整体爬坡衰减，那是**耐久性**问题；若每次进攻后 10 min 内只能回到 85%，那是**重复性**问题。加 Zone 2 对后者帮助有限，需要结构化恢复窗口内的重复峰值课。

---

## 韧性：扰动下维持或恢复功能

**定义**：在疲劳、环境极端（热、 hypoxia、脱水）或心理负荷（认知疲劳、疼痛）下，维持或恢复生理与机械功能的能力（Jones & Kirby, 2025；Meixner et al., 2025）。韧性**包含**生理疲劳抵抗，但外延更大——它是多系统（代谢、神经肌肉、体温调节、认知）的整合。

**典型赛事**：沙漠超马、高原环赛、高温铁三、多日无完整睡眠的极限赛。

**关键证据**

Jones 和 Kirby（2025）在 *Scand J Med Sci Sports* 讨论 resilience 的训练路径：热适应、冷适应、altitude acclimation、睡眠与营养保障、心理技能。Meixner 建议用**受控扰动协议**评估——在热 chamber 或 dehydrating 条件下复测表现，而非只做新鲜 step test。

Barley 等人（2018）与 Funnell 等人（2024）显示：急性脱水可在不显著改变神经肌肉功能的情况下损害耐力表现——韧性测试必须控制 hydration 状态，否则结果不可比。Guy 等人（2015）的热适应综述给出 10–14 天 acclimation 框架，与 Jones & Kirby 一致。

**2 小时马拉松 sub-2 的启示**

Meixner 引用 Breaking2 项目：即便极小的经济性或阈值恶化，在 42 km 尺度上都会被放大。精英的「边际增益」很多时候来自 durability 与 resilience 的叠加，而不是再榨 2 ml·kg⁻¹·min⁻¹ 的 VO₂max。

**和耐久性的边界**：高耐久性不等于高韧性。Meixner 举例：高耐久性但低韧性的运动员，在常温 TT 很强，一到高温或高海拔就崩盘；反之，韧性训练有回报的项目，不能只用「能骑多久 Zone 2」来替代。

---

## 四构念交互：两个案例画像

Meixner 原文 Table 1 给出四构念的运动专项表型。下面两个合成案例用于教学（分数为 0–100 相对示意，非实验室实测）：

**案例 A · 环赛型 GC 副手**

- 耐久性 72：3 h @75% FTP 后 5 min 功率降 12%
- 疲劳性 85：连续跟进攻时短坡衰减小
- 重复性 58：同赛日第三次 8 min 爬坡比第一次低 8%
- 韧性 70：30°C 下表现尚可

训练重点：重复性——预负荷后 4×5 min @95% 5 min MMP，组间 8 min 低强度，追踪末组/首组功率比。

**案例 B · 铁三 TT 型**

- 耐久性 88：90 min 预负荷后 MHIT 下移 <3%
- 疲劳性 75：乱战式短坡略弱
- 重复性 65：非主项
- 韧性 78：热适应完成

训练重点：维持耐久性优势，赛前热适应 block，不必照搬环赛重复峰值课。

Meixner Table 1 还列出典型表型对照：

| 构念 | 低表现信号 | 高表现信号 | 误训风险 |
|------|------------|------------|----------|
| 耐久性 | 90 min 后 HR 漂移 >5% 且功率被迫降 | MHIT 下移 <5% | 只加 VO₂max 短间歇 |
| 疲劳性 | 20 kJ·kg⁻¹ 后 3 min MMP 降 >10% | 同负荷下降 <5% | 只加长距离 Zone 2 |
| 重复性 | 第三组/第一组 <92% | ≥95% 且 HR 恢复快 | 只练单次 5 min 峰值 |
| 韧性 | 热环境衰减 >12% | 扰动下衰减 <8% | 忽略热/ hydration 备战 |

![图5：四构念运动员画像雷达——案例 A/B 与均衡参考（教学示意）](/images/posts/durability-four-constructs/figure4_athlete_phenotype_radar.webp)

---

## 怎么测：四类可复刻协议

以下协议对应 TIDieR 要素：谁、什么、何时、多少、如何判断。

### 1. 耐久性（骑行/跑步）

| 要素 | 规格 |
|------|------|
| 谁 | 有 FTP 或 CS 基线的竞赛运动员 |
| 什么 | 90–180 min 预负荷 @65–75% FTP（或 CS 的 75–85%）+ 5 min 全力复测 |
| 何时 | 基础期末或专项期前 6–8 周，TSB > −15 |
| 多少 | 预负荷累积 ≥90 min；骑行可目标 30 kJ·kg⁻¹ 总做功 |
| 判断 | 5 min 复测功率相对新鲜基线：降 <5% 优，5–10% 中，>10% 短板 |

跑步可改用 Smyth 式 decoupling：对比 5–10 km 与 35–40 km 的心率/配速比，目标全程 <1.15。

**操作细节（骑行耐久性测试课 · 完整流程）**

上午完成：① 20 min 热身；② 90–120 min @68–72% FTP，记录 HR 与 RPE 每 15 min；③ 停车 2 min 补水；④ 5 min 全力（户外同坡或 smart trainer）；⑤ 冷却 10 min。对比过去 8 周同协议 5 min 功率。若 HR 在预负荷末段较起点高 ≥8% 且 5 min 功率降 ≥10%，耐久性列为赛季重点。碳水：测试前 24 h 正常加载，测试中 60–90 g/h，否则测的是糖原 depleted 状态而非 durability 本身（Clark 2019）。

### 2. 疲劳性（骑行）

| 要素 | 规格 |
|------|------|
| 谁 | 公路赛/越野运动员 |
| 什么 | 预负荷至 20–40 kJ·kg⁻¹（或 Spragg 式 5×8 min @105% CP）→ 测 15 s / 3 min MMP |
| 何时 | 专项期，距目标赛 8–12 周 |
| 判断 | 3 min MMP 衰减 <8% 为良好；15 s 衰减 >15% 提示短 efforts 疲劳性高 |

### 3. 重复性（骑行/跑步）

| 要素 | 规格 |
|------|------|
| 谁 | 多日赛、含多次同长度爬坡的赛事运动员 |
| 什么 | 3×（5–8 min @95% 目标 MMP，间 10 min 低强度） |
| 判断 | 第三组/第一组功率 ≥95%；HR 恢复 1 min 内降 ≥15 bpm |

**操作细节（骑行重复性测试课）**

1. 热身 20 min 渐升 + 3×30 s 开腿
2. 第一组 6 min @ 目标 95% 最近 6 min MMP，坐姿稳定
3. 恢复 10 min @ 50–55% FTP，不允许 zero
4. 第二、三组重复，记录每组 avg power、HR peak、RPE
5. 若 outdoor：选同一爬坡，风向相近；indoor 更可控

**操作细节（跑步 decoupling 监测）**

长 run 中每 5 km 记录 pace 与 HR。计算 5–10 km 段 HR/pace 比作为 baseline，对比 35–40 km 段（或最后 10% 距离）。比值 >1.15 提示 durability 短板；结合 Smyth 三分组，可设定个体目标：精英马拉松目标 <1.10，业余 Sub-4h 可接受 <1.18（经验级 · 非官方阈值）。

### 4. 韧性（条件测试）

| 要素 | 规格 |
|------|------|
| 谁 | 高温/高原/超马目标者 |
| 什么 | 在热环境（30°C+）或 2% 脱水后，重复上述 5 min 或 20 min 测试 |
| 判断 | 相对常温/ hydrated 基线衰减 <8% 为可接受 |

**个人判断 2**：耐久性测试如果不带预负荷，测到的只是「新鲜峰值」，对 Meixner 框架几乎没有诊断价值。我要求运动员赛季内至少做两次「预负荷 + 复测」，间隔 8 周，看衰减幅度是否缩小——这比单次 FTP 测试更能反映比赛日表盘。

**常见问题（教练 FAQ）**

**Q：Intervals/WKO 的 durability 曲线等于 Meixner 四构念吗？**

不等于。软件曲线多是 fatigue 后 PD 下移的统计投影，混合了 durability 与 fatigability，不含 repeatability（恢复窗口）和 resilience（环境扰动）。可以当起点，不能当完整诊断。

**Q：VO₂max 高是否意味着四构念都高？**

否。Spragg 与 Maunder 系列均显示：VO₂max 与 fatigue 后表现相关有限。高 VO₂max 低 repeatability 的车手在环赛 GC 中很常见——引擎大，恢复慢。

**Q：业余车手需要测 kJ·kg⁻¹ 吗？**

若目标赛事 >3 h 且有关键爬坡/TT，建议至少测一次 20–30 kJ·kg⁻¹ 后的 5 min 衰减，建立个人档案。无需每周测。

**Q：四构念训练会取代 Zone 2 吗？**

不会。Spragg 2023 与 Meixner 均强调低强度量是 fatigability 与 durability 的底座。四构念 block 是专项期增量，不是替换 aerobic base。

**Q：只有心率表、没有功率计怎么办？**

跑步可优先用 Smyth 式 decoupling（配速对 HR 比）。骑行无功率计时，重复性可用同一段爬坡三次计时的衰减代替 MMP，但精度低于功率计，结论只能作方向性参考。

---

## 怎么练：按短板分流

**耐久性**

Matomäki 等人（2023）报告：低强度量与高强度块均可改善 durability，机制可能不同——前者偏毛细血管与基质，后者偏阈值附近刺激。读文献时别把「durability 改善」自动等同「四构念都改善」。实践上：周训练量 8 h 以上者，保证每周 1 次 2–4 h Zone 2；专项期加入 1 次 90 min 预负荷 + 20 min @95% FTP 稳态（Stevenson 式延长预负荷）。力量训练（Zanini 2025，跑步 RCT）可作为辅助，骑行转用证据不足。

**疲劳性**

Spragg 等人（2023）发现职业车手赛季中阈值下时间占比与 fatigability 相关。低强度「量」仍是底座；专项期加入随机强度 ride（含多次 2–5 min @110% FTP，不固定恢复），模拟乱战。单次 3 h 内多次短坡进攻比 3 h 匀速更能暴露 fatigability——与 Spragg 2024 的强度大于总量逻辑一致。

**重复性**

公开功率文件中的 Vermaerke 式课表（E 级 · 教练实践）：4 h Zone 2 后做 3×3 min 接近峰值——验证深度疲劳后能否复现。8–12 周追踪末组/首组比。还可采用「压缩恢复」progression：同一 3×6 min 课，组间从 12 min 逐步压到 8 min，功率保持率 ≥95% 再压缩——比单次极限测试更安全。

**韧性**

Jones & Kirby（2025）：热适应 10–14 天、赛前 72 h 睡眠保护、碳水 60–90 g/h 比赛补给、高原预适应。铁三选手应在 brick 中做 mini 热适应，而不是只练 indoor FTP。Meixner 引用 cognitive dual task 与 pain perception——极限 ultra 含 Central Governor 成分，超出本文处方范围，但不可完全忽略。

**什么时候不该这么练**

- TSB < −25 或 HRV 连续 3 天低于基线 15%
- 预负荷测试周已有比赛或 B 级赛
- 未建立 FTP/CS 基线就做 kJ·kg⁻¹ 衰减测试

**按周训练量分人群（8 周专项 microcycle 示例）**

**A 版 · 周训练 12 h 以上（环赛/多日赛导向）**

| 周次 | 关键课 | 构念靶向 |
|------|--------|----------|
| W1–2 | 1× 3 h Zone 2 + 3×5 min 复测 | 耐久性基线 |
| W3 | 1× 随机强度 ride（含 6×3 min @110% FTP） | 疲劳性 |
| W4 | 减载 40% | 吸收 |
| W5–6 | 1× 4 h 预负荷 + 4×5 min @95% MMP / 10 min 恢复 | 重复性 |
| W7 | 热环境或 sleep 限制下 5 min 复测 | 韧性 |
| W8 | 减载 + 赛前 simulation | 整合 |

**B 版 · 周训练 5–8 h（马拉松/铁三 TT 导向）**

| 周次 | 关键课 | 构念靶向 |
|------|--------|----------|
| W1–2 | 1× 90 min 稳态 + 5 min 全力 | 耐久性 |
| W3 | 1× 2 h 含 3×8 min @95% FTP | 阈值附近量 |
| W4 | 减载 | 吸收 |
| W5–6 | 1× 2.5 h 长跑 decoupling 监测 | 耐久性 |
| W7 | 热适应短骑 60 min ×3 天 | 韧性 |
| W8 | 赛前 taper | 整合 |

B 版不必做 Vermaerke 式 4 h + VO₂ 双段——时间预算不够时，重复性 block 整季最多 2 个，避免喧宾夺主。

**怎么判断练对了**

- 8 周后同协议预负荷下 5 min 功率衰减缩小 ≥3 个百分点
- 同赛日第三次爬坡/首组功率比从 92% 提升到 ≥95%
- 热环境测试相对衰减缩小（韧性）

---

## 证据不够的地方

Meixner 等人（2025）在文末明确：四构念目前仍是**概念框架**，缺乏像 VO₂max 那样全球统一的实验室标准。不同研究使用不同预负荷（kJ·kg⁻¹ vs 时间 vs 强度），跨研究比较困难。跑步 decoupling 指标能否直接用于骑行，尚无大样本验证。韧性测试在业余运动员中的可重复性和成本，也是开放问题。

**具体缺口清单**

1. **阈值未统一**：Muriel 用 20/30/40 kJ·kg⁻¹，Spragg 用 CP 百分比预负荷，Smyth 用 HR/pace decoupling——三者相关性与换算公式尚未建立。
2. **干预 RCT 少**：除 Matomäki 2023、Zanini 2025 等少数研究，多数证据为职业车手观察；业余运动员能否复制职业 protocol 未知。
3. **软件 KPI 混淆**：训练平台聚合指标可能让运动员误以为「durability 分数上升 = 全面进步」——Meixner 明确反对 umbrella 化。
4. **心理/认知维度**：resilience 的 cognitive 组件缺乏场测标准，教练只能依赖 RPE 与 sleep 日志等代理指标。
5. **女子数据**：Mateo-March 2025 才系统报告性别差异，历史文献以男子为主，女子处方需保守外推。

我不会假装已经有一张「四构念综合分数」可以直接写进训练软件。现阶段最诚实的做法，是按目标赛事选 1–2 个构念深测，而不是四个全测一遍然后取平均。

**赛季时间线建议**

基础期（12–16 周）：以三因素与低强度量为主，耐久性仅做 1 次 baseline（90 min 预负荷 + 5 min），建立 decoupling 或 MHIT 档案。-build 期（8 周）：根据目标赛事插入上表 A/B microcycle 中的 1 个靶向 block——环赛选手做 repeatability，铁三选手做 durability + 韧性。赛前 2 周：停止一切新的预负荷测试，只做减载与 simulation。比赛周：不再测 fatigability（Muriel 式预负荷会破坏 taper）。

**与减量的关系**

四构念训练本身是高负荷。重复性 block 与 Vermaerke 式课表的 TSS 往往高于普通 VO₂max 间歇，因为预负荷时长长。若 CTL 已高，插入 block 时必须同步减其他高质量课，否则测到的衰减是**训练负荷过载**，不是构念短板。

---

## 适用边界

1. **赛事类型决定权重**：1 h TT 几乎只看三因素；5 h 公路赛四构念才进入前排。
2. **性别差异**：Mateo-March 等人（2025）报告职业车手 durability 存在性别差异；Smyth（2022）中女性 marathon decoupling 优于男性。处方需个体化，不可直接套用男子职业数据。
3. **测量生态效度**：实验室 step test 预测赛场的能力有限；Peeters 等人（2025）强调 race simulation 设计。
4. **遗传与训练史**：repeatability 随训练年限改善（Almquist 2023），短期 block 未必见效。
5. **非医疗声明**：本文讨论运动表现，不用于诊断疾病、过度训练综合征或心理健康问题。

6. **软件与实验室差异**：WKO、Intervals、INSCYD 等对 fatigue 后曲线的建模方法不同，跨平台数值不可直接比较；以同一平台纵向趋势为准。

**回到开头那块表盘**

第三座爬坡从 5.4 掉到 5.0 W/kg，可能是重复性、疲劳性、耐久性，或在高温赛段还要加上韧性。四构念不是四个新 buzzword，而是把比赛日表盘拆成四块独立读数。三因素告诉你发动机出厂参数；四构念告诉你参数在扰动下还能维持多久。

赛季里时间有限。先问目标赛事要哪块表盘最准，再选测试和训练 block——这比再加一堂 FTP 20 min 更接近答案。

**与 Jones「第四维度」的关系（避免混读）**

| 维度 | Jones 2023 | Meixner 2025 四构念 |
|------|------------|---------------------|
| 定位 | 单一 umbrella：physiological resilience | 四个可分开测量 construct |
| 测量 | 疲劳后表现 general | 各 construct 专用 protocol |
| 教练用法 | 「练疲劳抵抗」口号 | 按赛事分流到 durability/fatigability/repeatability/resilience |
| 本文立场 | 承认历史贡献 | 采用 Meixner 拆分，避免训练处方模糊 |

Jones 打开了一扇门；Meixner 试图把门后的房间开灯分区。读文献时看到「resilience」一词，先问作者指的是 umbrella 还是 Meixner 四构念之一——否则引用会对不上。

**Meixner 原文的四条训练含义（压缩）**

1. **耐久性**：力量训练与高低强度耐力均可能有贡献（Meixner 引 Zanini 2025、Matomäki 2023）；长距离副最大量是底座。
2. **疲劳性**：赛季阈值下时间占比、氧化酶与代谢效率；随机强度比纯累积 kJ 更接近赛场。
3. **重复性**：随训练年限成熟；恢复窗口匹配项目； heats 与环赛需不同 protocol。
4. **韧性**：热/ altitude acclimation、睡眠、fueling、心理——赛前 2–4 周集中处理，不是赛前一周临时抱佛脚。

这四条不是「加一堂课」清单，而是赛季排期时的检查表：你的 block 是否覆盖目标赛事对应的那一行。

**读 Meixner 原文时建议重点看的三处**

1. **Table 1**：四构念定义、测量、表型、专项——本文图 1 的中文化即来自此表。
2. **Interplay 段**：高 durability + 低 repeatability 等组合误判——对应上文案例 A。
3. **Future research 段**：呼吁 sport-specific metrics——解释为何本文给出 A/B 两套 microcycle 而非 universal 处方。

若你只有 20 分钟读完：看「关键结论」分流 → 对照目标赛事选 1 个构念 → 抄对应测试 protocol → 8 周后复测同一指标。其余章节是证据与边界，供第二次精读。铁三选手可跳过重复性 deep dive；环赛爱好者可跳过 marathon decoupling 细节。

---

## 主张-证据矩阵

以下卡片将正文核心决策压缩为可审计条目。推荐强度图标：● 强推荐 / ◐ 条件推荐 / ○ 不推荐。证据等级与推荐强度分离——A 级证据也可因适用边界窄而只给条件推荐。

**主张 0（框架）**

- 内容：教练决策应先分流目标赛事，再选 1–2 个构念深测，而非四测平均
- 推荐强度：● 强推荐
- 证据等级：B · 概念综述 + 场测综合
- 来源：Meixner 2025；Peeters 2025
- 适用边界：竞赛耐力项目

**主张 1**

- 内容：四构念不可合并为单一「疲劳抵抗分数」
- 推荐强度：○ 不推荐合并
- 证据等级：C · 概念综述
- 来源：Meixner et al. (2025)
- 适用边界：科研与训练软件设计

**主张 2**

- 内容：马拉松/长距离 TT 应优先测耐久性（decoupling 或 MHIT 下移）
- 推荐强度：● 强推荐
- 证据等级：A · 大样本观察 + 实验室
- 来源：Smyth 2022；Stevenson 2022
- 适用边界：≥90 min 副最大输出赛事

**主张 3**

- 内容：环赛/多日赛应优先测重复性，并辅以疲劳性
- 推荐强度：● 强推荐
- 证据等级：B · 综述 + 观察
- 来源：Meixner 2025；Peeters 2025
- 适用边界：含恢复窗口的多次近最大努力

**主张 4**

- 内容：疲劳性应用 kJ·kg⁻¹ 或高强度预负荷 + MMP 衰减量化
- 推荐强度：◐ 条件推荐
- 证据等级：B · 职业车手场测
- 来源：Spragg 2024；Muriel 2022
- 适用边界：有 CP/FTP 基线的骑行者

**主张 5**

- 内容：预负荷强度比总做功更能预测短 efforts 衰减
- 推荐强度：◐ 条件推荐
- 证据等级：A · 交叉设计
- 来源：Spragg 2024
- 适用边界：1 s–3 min 爆发；12 min 差异不显著

**主张 6**

- 内容：低强度量与高强度块均可改善 durability
- 推荐强度：◐ 条件推荐
- 证据等级：B · 干预
- 来源：Matomäki 2023
- 适用边界：样本与机制待 replication

**主张 7**

- 内容：韧性需热/脱水/心理等扰动协议，不能只用新鲜实验室测试
- 推荐强度：◐ 条件推荐
- 证据等级：B · 综述
- 来源：Jones & Kirby 2025
- 适用边界：极端环境赛事

**主张 8**

- 内容：预负荷测试不得安排在 taper 周或 B 级赛周
- 推荐强度：● 强推荐
- 证据等级：E · 教练共识（负荷管理）
- 来源：Peeters 2025；本文赛季时间线
- 适用边界：所有使用 Muriel/Spragg 式预负荷的运动员

**主张 9**

- 内容：女子运动员 durability 阈值需与男子数据区分解读
- 推荐强度：◐ 条件推荐
- 证据等级：B · 场测
- 来源：Mateo-March 2025；Smyth 2022
- 适用边界：性别混合数据外推时

---

## 参考来源

[1] Meixner B, Joyner MJ, Sperlich B (2025) · 概念综述 · Journal of Applied Physiology · 证据等级 B

[2] Maunder E, Seiler S, Mildenhall MJ, Kilding AE, Plews DJ (2021) · 综述 · Sports Medicine · 证据等级 A

[3] Jones AM (2023) · 观点 · Journal of Physiology · 证据等级 B

[4] Stevenson JD, Kilding AE, Plews DJ, Maunder E (2022) · 实验室 · European Journal of Applied Physiology · 证据等级 A

[5] Spragg J, Leo P, Giorgi A, Gonzalez BM, Swart J (2024) · 交叉设计 · European Journal of Sport Science · 证据等级 A

[6] Spragg J, Leo P, Swart J (2023) · 观察 · European Journal of Sport Science · 证据等级 B

[7] Smyth B, Maunder E, Meyler S, Hunter B, Muniz-Pumares D (2022) · 大样本观察 · Sports Medicine · 证据等级 A

[8] Peeters WM, Barrett M, Podlogar T (2025) · 综述 · European Journal of Applied Physiology · 证据等级 B

[9] Clark IE, Vanhatalo A, Thompson C et al. (2019) · 实验室 · Journal of Applied Physiology · 证据等级 A

[10] Matomäki P, Heinonen OJ, Nummela A et al. (2023) · 干预 · Frontiers in Physiology · 证据等级 B

[11] Jones AM, Kirby BS (2025) · 综述 · Scandinavian Journal of Medicine & Science in Sports · 证据等级 B

[12] Almquist NW, Hansen J, Rønnestad BR (2023) · 纵向观察 · Medicine & Science in Sports & Exercise · 证据等级 B

[13] Zanini M, Folland JP, Wu H, Blagrove RC (2025) · RCT · Medicine & Science in Sports & Exercise · 证据等级 B

[14] Joyner MJ, Coyle EF (2008) · 综述 · Journal of Physiology · 证据等级 A

[15] Muriel X, Mateo-March M, Valenzuela PL et al. (2022) · 场测 · 证据等级 B

[16] Hunter B, Maunder E, Jones AM et al. (2025) · 方法学 · Experimental Physiology · 证据等级 B

[17] Gallo G, Faelli EL et al. (2024) · 实验室 · European Journal of Applied Physiology · 证据等级 A

[18] Rothschild JA et al. (2025) · 观察 · European Journal of Applied Physiology · 证据等级 B

[19] Enoka RM, Duchateau J (2016) · 综述 · Medicine & Science in Sports & Exercise · 证据等级 A

[20] Barley OR et al. (2018) · 实验室 · Frontiers in Physiology · 证据等级 B

[21] Guy JH et al. (2015) · 综述 · Sports Medicine · 证据等级 A

[22] Mateo-March M et al. (2025) · 场测 · Journal of Science and Medicine in Sport · 证据等级 B

---

*证据声明：核心框架来自 Meixner et al. (2025) 概念综述；场测与干预结论存在研究间预负荷定义差异。教练实践处方含 E 级经验，已在正文标注。*

**@sumulige** · 教练 / 运动科学写作者

你最近一场目标赛事里，第三座坡或最后一个 5 km 掉速最明显——你怀疑是重复性、疲劳性还是耐久性？留言你的项目和掉速幅度，我按四构念帮你拆一版测试顺序。带上你的目标赛事类型，回复更快。
