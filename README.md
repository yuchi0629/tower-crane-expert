# Tower Crane Expert

面向 Codex 的塔机专业 Skill 仓库，采用“总负责人—专业子 Skill”结构。用户只需调用 `$tower-crane-expert`，由它判断任务并加载必要的专业模块。

## 当前结构

```text
tower-crane-expert/
├─ scripts/
│  └─ install.ps1
└─ skills/
   ├─ tower-crane-expert/
   │  ├─ SKILL.md
   │  └─ agents/openai.yaml
   ├─ tower-crane-sample-reader/
   │  ├─ SKILL.md
   │  ├─ agents/openai.yaml
   │  └─ references/
   │     ├─ knowledge-routing.md
   │     └─ knowledge-base/
   │        ├─ 知识库索引.md
   │        ├─ 样本解读/
   │        └─ 型号性能库/
   ├─ tower-crane-standards/
   │  ├─ SKILL.md
   │  ├─ agents/openai.yaml
   │  ├─ scripts/import_standard_list.mjs
   │  └─ references/
   │     ├─ standards-routing.md
   │     ├─ standards-overview.md
   │     ├─ standards-catalog.csv
   │     ├─ version-status.md
   │     └─ source/
   └─ zhonglian-ppt-template/
      ├─ SKILL.md
      ├─ agents/openai.yaml
      ├─ references/template-map.md
      └─ assets/PPT模板.pptx
```

## Skill 分工

- `$tower-crane-expert`：唯一用户入口，只进行任务分类、子 Skill 调度、依赖排序和结果汇总。
- `$tower-crane-sample-reader`：读取塔机样本、查询性能与配置、完成型号选型和竞品样本比较。
- `$tower-crane-standards`：维护标准体系、版本状态、适用范围、标准关系和条文证据。
- `$zhonglian-ppt-template`：使用固定中联模板制作可编辑PPT。

未来可增加与现有子 Skill 平行的：

- `$tower-crane-calculation`：塔机结构、机构、部件和公式计算。

未建立的模块不会由总负责人自行补充知识。

## 调用

用户始终调用总入口：

```text
$tower-crane-expert R220-10在65米幅度能吊多少？
```

```text
$tower-crane-expert 对比R220-10和MDT 219 J10，并制作性能对比PPT。
```

第一项只调用样本解读 Skill；第二项先调用样本解读 Skill形成证据，再调用PPT Skill。

## 分层加载

1. 总入口只加载任务命中的子 Skill。
2. 样本解读 Skill 先按品牌和塔机类型加载通用规则。
3. 只有具体型号查询、选型或比较时才读取型号索引、目标型号卡和必要的性能CSV。
4. 原始PDF只用于原文复核、补录、页码追溯或完整重读。
5. PPT模板和制作规则只在任务明确要求PPT时加载。

## 安装

在 PowerShell 中进入仓库后运行：

```powershell
.\scripts\install.ps1
```

安装脚本会把四个现有 Skill 复制到当前用户的 `.codex\skills` 目录。若目标目录已经存在，脚本会停止而不会覆盖。

## 工程边界

仓库中的数据与规则用于资料解读、技术沟通和方案预选。正式工程设计、结构验算和项目应用仍须结合原始厂家资料、适用标准、具体配置及项目条件复核。
