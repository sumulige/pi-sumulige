---
title: AI 研究工作流与技能系统设计拆解
summary: 探索如何以可复现、可核验的模块化技能与证据链组织个人研究管线，而非停留在一次性对话。
date: '2026-02-26'
tier: note
category: essay
topic: AI 与工具
tags:
  - AI Engineering
  - Workflow
  - Research
isNew: false
draft: false
readingMinutes: 5
wordCount: 1682
githubPath: src/content/posts/ai-research-skills-deep-dive.md
canonicalSource: obsidian
---
## 一、它是什么？

**AI-research-SKILLs** 是由 [Orchestra Research](https://github.com/zechenzhangAGI/AI-research-SKILLs) 维护的一个**开源 AI 能力扩展包仓库**。它的设计哲学是：将 Claude、Cursor、Gemini 等 AI 编程助手从"通用聊天机器人"升级为**垂直领域的专家级代理（Agent）**。

每个 Skill 本质上是一份结构化的 **"专家知识注入"**——通过一个 `SKILL.md` 文件 + 参考文档 + 模板资源，将某个特定领域（如论文写作、模型部署、创意研究）的顶级专家经验固化为 AI 可读取和执行的标准操作流程（SOP）。

---

## 二、它怎么做的？——技术架构分层

整个系统由三层架构组成：

### 第 1 层：分发与加载（OpenSkills 生态）

![AI-research-SKILLs 安装与加载流程](/images/posts/ai-research-skills-deep-dive/figure1_skills_install.webp)

- **安装命令**：`npx openskills install zechenzhangAGI/AI-research-SKILLs`
- **落盘位置**：项目内 `.claude/skills/<skill-name>/`
- **元数据追踪**：每个 Skill 含 `.openskills.json`，记录来源仓库、安装时间等

### 第 2 层：Skill 内部标准结构

每个 Skill 严格遵循统一的文件规范：

```
.claude/skills/<skill-name>/
├── SKILL.md            ← 核心指令文件（YAML 元数据头 + Markdown 正文）
├── .openskills.json    ← 安装元数据
├── references/         ← 深度参考文档（写作指南、API 文档、评审标准等）
└── templates/          ← 可复用资源（LaTeX 模板、代码脚手架等）
```

其中 `SKILL.md` 的 YAML 头部定义了触发条件：

```yaml
---
name: ml-paper-writing
description: Write publication-ready ML/AI papers for NeurIPS, ICML...
version: 1.0.0
tags: [Academic Writing, NeurIPS, ICML, ICLR, LaTeX, Paper Writing]
dependencies: [semanticscholar, arxiv, habanero, requests]
---
```

当用户在对话中提出的需求与 `description` 和 `tags` 的语义匹配时，AI Agent 会自动加载并遵循该 Skill 中定义的完整工作流。

### 第 3 层：Skill 正文的知识编码模式

每份 `SKILL.md` 通常包含以下模块（以 `20-ml-paper-writing` 为例）：

| 模块                       | 作用                             | 示例                                              |
| -------------------------- | -------------------------------- | ------------------------------------------------- |
| **When to Use**            | 明确的触发场景                   | "从研究 Repo 开始写论文"、"格式迁移"              |
| **Core Philosophy**        | 行为准则与价值观                 | "先主动出稿，再迭代反馈"                          |
| **Workflow（编号）**       | 多条标准操作流程（含 Checklist） | Workflow 0: 从 Repo 开始 → Workflow 4: 模板初始化 |
| **Writing Philosophy**     | 来自顶级学者的蒸馏知识           | Neel Nanda 叙事原则、Farquhar 5句式摘要           |
| **Critical Rules**         | 强制红线                         | "绝不从记忆生成 BibTeX"（引用幻觉率 ~40%）        |
| **Quick Reference Tables** | 按会议整理的页数限制、格式要求   | NeurIPS 9页、ICML 8页                             |
| **Common Issues**          | 典型错误与修复方案               | "摘要太泛" → 删掉第一句                           |
| **Reviewer Criteria**      | 评审维度与评分标准               | 质量、清晰度、重要性、原创性                      |

---

## 三、能实现什么？——85 个 Skill 的全景能力图

你当前安装了完整的 **85 个 Skill**，覆盖 AI 研究的全生命周期。按功能分为**五大能力域**：

### 能力域 1：研究写作与学术出版（3 个核心 Skill）

| Skill                                                                                                                            | 能力                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 20-ml-paper-writing                       | 完整的论文写作工作流：6 大会议模板、引用验证 API、审稿人视角评估、格式迁移、Checklist 核对          |
| brainstorming-research-ideas     | 10 套结构化创意激发框架：问题优先、抽象阶梯、矛盾狩猎、跨领域花粉、失败边界探测、简洁性测试等       |
| creative-thinking-for-research | 8 套认知科学创造力引擎：Koestler 双联想、Boden 约束操纵、Kauffman 邻近可能、Rothenberg 双面神思维等 |

### 能力域 2：模型训练与微调（~25 个 Skill）

涵盖从小模型到超大模型的全部训练场景：

- **微调工具链**：`axolotl`, `llama-factory`, `trl-fine-tuning`, `unsloth`, `peft`, `litgpt`
- **分布式训练**：`deepspeed`, `megatron-core`, `pytorch-fsdp2`, `pytorch-lightning`, `torchtitan`
- **强化学习训练**：`grpo-rl-training`, `openrlhf`, `simpo`
- **知识蒸馏与压缩**：`knowledge-distillation`, `model-pruning`, `model-merging`
- **专家混合模型**：`moe-training`

### 能力域 3：推理部署与优化（~15 个 Skill）

- **高性能推理**：`vllm`, `sglang`, `tensorrt-llm`, `llama-cpp`
- **量化技术**：`awq`, `gptq`, `bitsandbytes`, `hqq`, `gguf`
- **高级优化**：`flash-attention`, `speculative-decoding`, `long-context`

### 能力域 4：RAG、检索与 Agent（~15 个 Skill）

- **向量数据库**：`faiss`, `chroma`, `pinecone`, `qdrant`
- **框架与编排**：`langchain`, `llamaindex`, `dspy`, `crewai`, `autogpt`
- **可观测性**：`langsmith`, `phoenix`, `mlflow`, `weights-and-biases`

### 能力域 5：多模态与特殊领域（~10 个 Skill）

- **视觉语言模型**：`llava`, `blip-2`, `clip`, `segment-anything`
- **音频**：`whisper`, `audiocraft`
- **图像生成**：`stable-diffusion`
- **安全与对齐**：`constitutional-ai`, `llamaguard`, `nemo-guardrails`, `prompt-guard`

---

## 四、是否支持扩展定制到其他领域？

**完全支持，且极其简单。** Skill 的核心就是一个 `SKILL.md` 文件，只需遵循以下格式即可创建你自己的领域 Skill：

### 4.1 最小可用 Skill 结构

```
.claude/skills/my-custom-skill/
└── SKILL.md
```

### 4.2 SKILL.md 模板

```yaml
---
name: my-custom-skill
description: 用一句话说明这个 Skill 做什么。当用户需要 XXX 时触发。
version: 1.0.0
author: Your Name
tags: [关键词1, 关键词2, 关键词3]
dependencies: []
---

# Skill 标题

## When to Use This Skill
- 场景描述1
- 场景描述2

## Core Philosophy
你的核心理念和约束规则。

## Workflow 1: 工作流名称
```

完整复刻 checklist：

- [ ] Step 1: ...
- [ ] Step 2: ...

```

详细步骤说明...

## Common Issues
| 问题 | 解决方案 |
|------|---------|
| ... | ... |
```

### 4.3 可扩展的领域示例

| 你的领域         | 可定制 Skill 方向                                                                                                      | 核心内容                                                                                                                                | 状态      |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| **运动科学**     | `sports-science-writing`     | 运动生理学术语库（中英双语）、FITT-VP/TIDieR 干预报告规范、MSSE/BJSM/JSCR 等 8 大期刊模板、效应量报告标准                               | ✅ 已实现 |
| **教练训练方案** | `coaching-plan-generation` | 周期化设计（经典/波动/区块/极化）、赛前减量协议（指数衰减模型）、TSS/CTL/ATL/TSB 负荷监控公式库、年度/周/课训练计划模板、运动员评估报告 | ✅ 已实现 |
| **医学临床**     | `clinical-report-writing`                                                                                              | CONSORT 声明、RCT 论文结构、医学统计规范                                                                                                | 待扩展    |
| **金融分析**     | `financial-analysis-report`                                                                                            | 财报结构模板、估值模型指南、合规披露清单                                                                                                | 待扩展    |
| **法律文书**     | `legal-document-drafting`                                                                                              | 合同条款模板、判例引用规范、风险评估框架                                                                                                | 待扩展    |

---

## 五、最佳实践推荐

### 对于你当前的场景（写付费级运动科学文章），最佳实践是：

#### 推荐方案：组合使用 3 个 Skill 的"三阶火箭"流程

![推荐方案：三阶火箭流程](/images/posts/ai-research-skills-deep-dive/figure2_three_stage_rocket.webp)

**阶段 1 – 选题与深度切入（creative-thinking）**

> 用"矛盾狩猎"框架找到文章的核心张力（例：减量训练中"练越少=表现越好"的悖论），用"问题重构"框架翻转视角（例：从"如何减量"重构为"减量为何只是疗伤"）

**阶段 2 – 结构化提纲（brainstorming-research-ideas）**

> 用"抽象阶梯"确定行文粒度，用"两句话测试"验证核心论点是否能一句话说清，用"利益相关者轮换"确保专业运动员和教练都能从中获得价值

**阶段 3 – 全文起草（20-ml-paper-writing）**

> 套用学术论文写作的"叙事原则（Narrative Principle）"构建全文主线（What / Why / So What），用"Farquhar 五句式"写摘要，用"Gopen & Swan 七原则"控制每一句的信息流向，最后用"去 AI 味"清单做终稿语言打磨

#### 为什么这是最佳实践？

1. **降维打击**：学术论文的严谨结构和证据链标准被应用到了内容创作领域，产出的深度远超常规博客文章
2. **可复制性**：三个阶段对应明确的 Workflow 和 Checklist，任何主题都可以复刻相同流程
3. **质量保险**：引用验证机制（强制 API 核查）和审稿人视角评估，在终稿阶段进行最后的质量把关

#### 操作提示

```
# 阶段 1 触发（选题探索）
"请使用 creative-thinking-for-research 技能，帮我用矛盾狩猎框架分析[主题]中的核心张力"

# 阶段 2 触发（结构梳理）
"请使用 brainstorming-research-ideas 技能，帮我为[主题]文章做发散→收敛→精炼的结构化提纲"

# 阶段 3 触发（全文写作）
"请使用 20-ml-paper-writing 技能，按照学术论文标准为[主题]起草完整的中文稿件"
```

---

## 六、总结对比

| 维度         | AI-research-SKILLs                     | 传统 Prompt 工程    |
| ------------ | -------------------------------------- | ------------------- |
| **知识深度** | 938 行分层 SOP + 5 份参考文档          | 一段几百字的 Prompt |
| **流程控制** | 编号 Workflow + Checklist + 红线规则   | 模糊的自然语言指令  |
| **质量保障** | 引用验证 API、审稿人评分标准           | 无                  |
| **可复用性** | `.claude/skills/` 自动加载，跨项目迁移 | 每次手动粘贴        |
| **可扩展性** | 遵循标准格式即可新增任意领域 Skill     | 不具备              |
| **协作性**   | 开源社区贡献，版本控制                 | 个人私有            |

> **一句话总结**：AI-research-SKILLs 是把"顶级专家的脑子"序列化为 Markdown 文件，让 AI Agent 能在需要时即时"加载"对应领域的全部知识和工作流程。
