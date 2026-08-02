# Tower Crane Expert

一个面向 Codex 的塔机技术 Skill 仓库，包含：

- `$tower-crane-expert`：塔机样本解读、性能查询、工况判断、选型与竞品对比。
- `$zhonglian-ppt-template`：使用固定中联模板生成可编辑 PPT。
- 已确认的中联平臂、中联动臂和波坦平臂样本阅读规则。
- 已知型号索引、型号卡、完整性能 CSV 和原始样本 PDF。
- 中联 PPT 模板原件。

## 仓库结构

```text
tower-crane-expert/
├─ README.md
├─ LICENSE
├─ .gitignore
├─ scripts/
│  └─ install.ps1
└─ skills/
   ├─ tower-crane-expert/
   │  ├─ SKILL.md
   │  ├─ agents/
   │  │  └─ openai.yaml
   │  └─ references/
   │     ├─ knowledge-routing.md
   │     └─ knowledge-base/
   │        ├─ 知识库索引.md
   │        ├─ 样本解读/
   │        └─ 型号性能库/
   └─ zhonglian-ppt-template/
      ├─ SKILL.md
      ├─ agents/
      │  └─ openai.yaml
      ├─ references/
      │  └─ template-map.md
      └─ assets/
         └─ PPT模板.pptx
```

## 分层与加载逻辑

1. `SKILL.md` 只保存核心流程、边界和路由，Skill 被调用时加载。
2. `knowledge-routing.md` 负责按品牌、塔机类型和任务类型选择知识文件。
3. `样本解读/` 保存跨型号通用的读表规则。
4. `型号性能库/已知型号索引.md` 只在型号查找、性能查询、选型或对比时读取。
5. 精确命中型号后先读型号卡，确有需要时再筛选性能 CSV。
6. `原始样本/` 仅用于原文复核、补录、页码追溯或完整重读。
7. PPT Skill 独立保存模板、页面映射和制作规则；塔机专家生成 PPT 时调用它。

这种结构避免每次调用都把所有型号数据和 PDF 加载进上下文。

## 安装

在 PowerShell 中进入仓库目录后运行：

```powershell
.\scripts\install.ps1
```

脚本会把两个 Skill 复制到当前用户的 `.codex\skills` 目录。若目标 Skill 已存在，脚本会停止，不会覆盖。

## 调用示例

```text
$tower-crane-expert R220-10 在 65 m 幅度能吊多少？
```

```text
$tower-crane-expert 对比 R220-10 和 MDT 219 J10，并生成性能对比 PPT。
```

塔机专家制作 PPT 时会联动 `$zhonglian-ppt-template`。

## PPT 章节能力

模板中的5页分别是总封面、目录、章节封面、正文和结束页的“页面角色”，不是章节数量限制。目录和章节封面按实际内容动态复制，因此支持4章及更多章节；目录超出单页承载量时可复制目录页续排。

## 工程边界

仓库中的数据与规则用于资料解读、技术沟通和方案预选。正式工程设计、结构验算和项目应用仍须结合原始厂家资料、适用标准、具体配置及项目条件复核。
