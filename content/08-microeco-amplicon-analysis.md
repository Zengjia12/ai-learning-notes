# 把 microeco 扩增子分析工作流做成 Codex Skill

这一篇记录如何把 R 包 `microeco` 的官方扩增子流程整理成一个可复用、可验证、可部署的 Codex Skill。目标不是收藏一段代码，而是让 Codex 在新的 16S/ITS 项目里能够按照明确边界完成预处理、探索分析、可视化并写出有证据支撑的结论。

项目仓库：https://github.com/Zengjia12/microeco-amplicon-analysis

## 先确定 Skill 的边界

`microeco` 从 OTU/ASV 或类似的特征丰度表开始，不负责原始 FASTQ 的质控、引物去除、去噪、拼接和嵌合体去除。这些步骤应由 QIIME 2、DADA2 等上游工具完成。

因此 Skill 明确覆盖以下下游流程：

1. 特征表、样本信息表、分类表和可选系统发育树的输入检查。
2. `tidy_taxonomy()`、`microtable` 构建、域过滤、污染过滤和丰度/出现频率过滤。
3. 稀释、TSS、CLR/RCLR、CSS 等归一化选择。
4. 物种组成、α 多样性、β 多样性、PCoA、PERMANOVA 和 PERMDISP。
5. 差异分类群、环境因子 db-RDA/相关分析以及可选的 FAPROTAX 性状预测。
6. 图表、结果表、R 对象、输入校验值、分析清单和证据摘要导出。

::: warn 不要把预测当实测
FAPROTAX、PICRUSt2 和 Tax4Fun2 的输出是性状映射或功能预测，不是基因表达、酶活性或代谢通量实测。`cal_func_FR(abundance_weighted = FALSE)` 主要反映分类群对性状的覆盖或功能冗余，不能直接写成“功能丰度”或组间功能增强。
:::

## 以官方教程为唯一 API 依据

Skill 内置了官方教程的快照：

- 官方教程仓库：https://github.com/ChiLiubio/microeco_tutorial
- 官方包仓库：https://github.com/ChiLiubio/microeco
- 教程快照 commit：`2df9bbccb70694230d83fbfbb9447a466beee13d`
- 教程对应版本：microeco v2.5.0
- 审核时包仓库版本：microeco v2.5.1

审核过程中逐项对照了 `microtable`、`trans_abund`、`trans_alpha`、`trans_beta`、`trans_diff`、`trans_env`、`trans_func` 的官方源码和教程示例，确保 Skill 中没有虚构的函数名或参数。

官方文献还包括 Liu 等发表在 *Nature Protocols* 的 microeco 工作流论文，以及最初发表在 *FEMS Microbiology Ecology* 的 microeco 软件论文。具体 DOI 记录在 Skill 的 `references/source_provenance.md` 中。

## Skill 的目录结构

```text
microeco-amplicon-analysis/
├─ SKILL.md
├─ agents/openai.yaml
├─ scripts/
│  ├─ validate_inputs.R
│  ├─ run_workflow.R
│  └─ summarize_results.R
└─ references/
   ├─ workflow.md
   ├─ conclusions.md
   ├─ source_provenance.md
   └─ microeco_tutorial/
```

`SKILL.md` 负责启动路由和核心约束；`workflow.md` 保存官方示例与模块映射；`conclusions.md` 规定如何把统计结果写成研究结论；三个 R 脚本分别负责输入检查、端到端分析和证据摘要生成。

## 分析脚本做了什么

`validate_inputs.R` 在正式分析前检查特征名、样本名、元数据匹配、零计数、非整数丰度、分组样本数、分类表覆盖和系统发育树 tip 对齐。

`run_workflow.R` 按需执行：

```text
Rscript scripts/run_workflow.R --otu FEATURE.csv --samples METADATA.csv --taxonomy TAXONOMY.csv --group GROUP_COLUMN --outdir RESULTS [--tree TREE.nwk] [--seed 123] [--rarefy-depth N] [--alpha-method KW] [--permutations 999] [--diff-method KW] [--diff-filter 0.001] [--kingdom-pattern "Bacteria|Archaea"] [--env-cols pH,TOC] [--faprotax TRUE]
```

脚本会拒绝未知参数，检查所选模块依赖，在任何过滤前保存 `dataset_raw`，把随机种子传给稀释过程，并记录置换次数、过滤阈值、输入 MD5 和绘图导出状态。如果没有提供稀释深度，脚本会明确警告多样性将基于未稀疏数据计算。

运行完成后，再生成可追溯的证据摘要：

```text
Rscript scripts/summarize_results.R --outdir RESULTS
```

该脚本读取已经导出的结果表，生成 `results_summary.md`，把每个数值结论链接到对应表格或图片，并区分 PERMANOVA 与 PERMDISP、关联与因果、性状预测与功能实测。

## 为什么需要结论规则

扩增子数据最容易出现的问题不是图画不出来，而是从结果中说得过多。

- α 多样性检验是组间差异证据，不等于生态系统功能差异，也不自动说明“更健康”。
- PERMANOVA 显著说明群落相异度与分组或模型项有关；如果 PERMDISP 也显著，就不能把结果只解释为群落中心位置不同。
- 不同差异丰度方法可能给出不同结果，应保留完整结果并报告预设主方法和敏感性分析。
- 环境 db-RDA 和相关分析描述关联或解释的变异，不单靠它们建立因果。
- 未显著不等于两组相同，不能把“没有证据”写成“证明没有差异”。

这些规则写进了 `references/conclusions.md`，避免模型把统计显著性直接扩写成生物学机制。

## 如何验证这个 Skill

验证分为三层。

第一层是结构校验。使用官方 `skill-creator` 的 `quick_validate.py` 检查命名、frontmatter 和未完成占位符，结果为 `Skill is valid!`。

第二层是脚本语法与错误路径检查。三个 R 脚本全部通过 `parse()`；同时测试了未知参数、重复参数、非法布尔值、非法置换数、非整数丰度、环境缺失值、树缺失特征和缺少可选依赖等场景。

第三层是真实回归测试。使用官方 microeco 16S 示例数据，选取 CW、IW、TW 三组的 30 个样本和 12,394 个特征，进行 11,000 深度稀释，设置随机种子 321 和 199 次置换，并运行系统发育树、环境变量、PERMANOVA、PERMDISP、差异分类群和 FAPROTAX。

回归运行生成了 7 张图和完整结果表，包括：

- 原始和分析后的 `microtable` 对象；
- 分类组成图和 α 多样性图；
- Bray-Curtis PCoA、PERMANOVA 和 PERMDISP；
- 差异分类群表与图；
- db-RDA、环境因子检验和属级相关分析；
- FAPROTAX 性状表和功能冗余结果；
- 自动生成的 `results_summary.md`。

## 如何使用

PowerShell：

```powershell
git clone https://github.com/Zengjia12/microeco-amplicon-analysis.git "$HOME\.codex\skills\microeco-amplicon-analysis"
```

macOS/Linux：

```bash
git clone https://github.com/Zengjia12/microeco-amplicon-analysis.git "$HOME/.codex/skills/microeco-amplicon-analysis"
```

重新开启 Codex 对话后调用：

```text
Use $microeco-amplicon-analysis to analyze this 16S amplicon project.
```

## 本次实践得到的经验

1. 先把官方文档、版本和 commit 固定下来，再写 Skill，可以显著减少“看起来合理但 API 不存在”的问题。
2. 只做静态检查不够，必须拿官方示例数据跑出完整结果，才能发现参数传递、输出格式和退出状态问题。
3. 结论生成必须由结果表驱动，不能让语言模型脱离表格补写显著性或功能机制。
4. 原始对象、过滤后对象和分析对象要分别保存，否则复现某个过滤决策时会很困难。
5. 发布包含上游仓库快照的 Skill 时，要排除嵌套 `.git`，否则父仓库会把它记录成 submodule/gitlink，而不是普通文件。

::: tip 继续维护
以后更新 microeco 时，先更新官方教程快照，再对照包源码、运行 `quick_validate.py` 和官方数据回归测试，最后再推送新版本。
:::
