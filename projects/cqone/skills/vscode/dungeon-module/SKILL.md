---
name: dungeon-module
description: cqone 副本开发、选型和专项检查。涉及副本入口、场景、Boss、爬塔、挑战、组队或扫荡的相关调用链。
---

# cqone 副本开发与专项检查

场内 HUD 开发前及检查时必读 [D10-Dock](references/review-checklist.md)。先查公共组件；随场景切换的常规组件放 `fgui/assets/Dock/`，在 `DockView.xml` 挂载并用控制器显隐，`DockView.ts` 注册 `UiComp`，业务 TS 可留原模块。独立开窗须说明必要性。

适用 cqone 的 Laya/FairyGUI 客户端。入口知识库为 `C:/Users/lu/Desktop/MyFeatures/features/Dungeon.md`；不是通用游戏副本设计技能。

## 业务与主程核心边界（优先约束）

- 常用 UI 复用先读 Dungeon.md 的“常用界面组件 / FGUI 复用速查”：从 BasicViews、DockView 和多个玩法调用发现组件，不局限用户举例；记录中文用途、实际类/资源绑定、公开设置接口及先例，区分自动跟场景的 HUD 与面板手动传数的组件。
- 日常副本业务开发先读 Dungeon.md 的“常用功能 / 通用能力 / 接口速查”，按中文关键词找入口，补充资料保持“能力 → 公开接口/数据 → 源码位置 → 使用要点”，不展开无关底层算法。
- 地图生成/加载、寻路实现、AI 行为树、选敌/战斗规则、技能伤害、场景实体与核心同步由主程维护；业务不得主动修改。核心也可能在 biz/scene、biz/fight，不能只保护 core 目录。
- 可以只读跟链和调用已有接口；普通开发/修复/检查请求不授权改接口的核心实现。确实需要改核心时，先列具体文件、能力缺口和影响，等待用户针对核心范围的明确授权或交主程处理。
- 专项检查发现核心问题只报告，禁止借清注释、格式化、重构或自动修复改核心；此限制优先于本技能下文以及 code-check 的默认落地规则。

## 先定位，再选型

1. 按 [my-features](../my-features/SKILL.md) 先读 FEATURES.md、Dungeon.md、DungeonModel.md、DungeonCatalog.md 与命中玩法详情，定位 FnId、FGUI、Win、Data、SceneTypeId、PlayId。初步详情仅作索引，与源码冲突时以当前源码核对并修正文档。
2. 根目录存在 `.codegraph/` 时先用 `codegraph_explore` 或 `codegraph explore` 找目标符号与调用链；不存在时直接用 rg。索引不可用或未覆盖的部分再精确读源码。
3. 选择普通单人、Boss/多 Boss、父子场景、爬塔、组队/协助、限时/跨服中的适用分支，可组合。不要因“塔”的名字套爬塔，也不要把所有限时副本都套 acts 活动壳。
   - 多 FnId 分清配置用途与实际注册；占位场景不进公共初始化。`ALL_LINE` 跨层时分开核对挑战目标、扫荡关卡和楼层红点（D1、D6）。
4. 实现时遵守 [code-standards](../code-standards/SKILL.md)，接现有 FGUI 前用 [fgui-ui-elements](../fgui-ui-elements/SKILL.md)；需要新模块骨架才用 [laya-module-scaffold](../laya-module-scaffold/SKILL.md)。活动壳确实涉及时再配合 acts-module。


[开发副本或分析、审查玩法逻辑与协议时必读业务模型和开发流程](references/model.md)

## 代码检查模式（必须按适用性展开）

读 [references/review-checklist.md](references/review-checklist.md)，执行 D1–D5；按实际行为选择 D6–D10。检查请求、协议处理和公共 callee，不只看本次改动行或 Win；调用层已防护不能重复报缺失。

公共链修改按行为选代表玩法：普通挑战、按怪次数、多 Boss/父子场景、爬塔、组队/协助、扫荡中受影响者。功能代码检查默认按 code-check 当前平台的授权边界处理；本技能不授予额外改代码权限。

报告列：`D编号 | 已通过/必须改/不适用/未验证 | 文件位置与调用链证据 | 建议或待验证场景`。不适用必须写原因；编译通过不能代替联调；缺证据写未验证。新副本或用户要求完整玩法检查时逐项覆盖；局部文案等小改可压缩不相关项并解释边界。

## 资料维护

- 功能结构变化更新对应详情及必要的 FEATURES.md；公共流程变化同步 Dungeon.md 与本技能的专项参考。
- 本技能属于 `projects/cqone/`；五平台变体、VS Code instructions 与 Cursor 摘要按 skill-variant-sync 等效同步，保留各平台报告格式。
- 不把历史特殊处理写成所有新副本要求：如五行塔结果转成功、特定玩法回主面板等，只有同样服务端/策划约定才复用。
