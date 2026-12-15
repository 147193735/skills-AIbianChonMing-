---
name: code-standards
description: cqone TypeScript 新建、修改、脚手架及规范审查。涵盖命名、注释、职责、协议、红点与 Laya/FGUI 生命周期。
---

# cqone TypeScript

写改 TS 前读本页。依据本技能的 [原规范](upstream/代码规范.md) 和 [增量约定](reference.md)，有疑问只查对应章节，禁止改用 SVN doc。IDEA 使用 [tuoqi](upstream/代码规范-idea设置.md)。

## 项目禁止修改范围（硬性）

以下路径相对于 **cqone 项目根目录**，仅可读取；禁止新增、修改、删除、重命名、移动或格式化，也不得通过脚本、生成器、构建或发布工具间接改动：

- `src/script/core/`（core）。
- `bin/`：唯一例外是由现有工具生成的 `cfg.bin`、`bundle.js`；禁止手工编辑这两个产物，也不得扩大到其他文件。
- `fgui/` 中除 `fgui/assets/` 以外的全部内容；`assets/` 仍须限于当前任务。
- `laya/`、`libs/`、`mini-game/`、`tool/` 的全部内容。
- 项目根目录下的文件（包括配置、工程文件及锁文件）。

执行工具前先确认输出范围；工具会改到上述禁止范围时不得运行。交付前检查差异，确认没有越界。发现必须修改禁止范围才能完成需求时，先向用户说明具体路径和原因，等待用户明确调整该范围；普通的实现、修复或重构请求不视为解除限制。


## 实现与交付自检

- 按任务逐项核对下列通则及命中专项。小范围修改沿用相邻风格，不移动成员、不重排无关 import、不顺手格式化。覆盖签名含可选参数须与父类一致。
- 禁重复 import、无意义透传和不必要的 any 或继承，优先组合。Po 不当 Mo，Long 限协议域，业务 id 用 string、数值用 number（id?.toString / Long.fromString，Long.toNumberOrZero / Long.fromNumber）。通用业务放 biz/common/data 或 view，core 与 UiUtil 禁放 FnId 等游戏语义。
- 循环、分组、过滤、求和、配表转换先查 core/util 和 ActDataUtil，已有接口直接复用。collectValues 仅供值快照，勿为取首个或猜组使用。
- 对象自管状态、展示和清理。只传 Mo、id、数量或下标，子组件自听 SECONDS_CHANGE，自清 Tween、Mv 等资源，Win 只编排。
- 沿用模块域词和类后缀，布尔优先 is/has/can/need/allow getter，收协议 on + 去 Po 的协议名，发 req，刷新 refresh，事件 on。包名、组件、Fn 等关键注册名逐分支显式写全，禁止拼接或映射。
- 新文件 import 在类头上方，类头含说明、@author zhangyongkang、@since yyyy-MM-dd。新增成员、常量、本类方法（含 private、getter）和改动签名写精简单行 /** 职责 */，少用 @param/@return。覆盖方法不加，v* 不自动补，保留人工注释。旧代码不补无关注释。体内只解释隐含原因，操作提醒和坑写在对话。
- 检查时只报告提示型注释和未使用的 import。仅在用户明确要求修改时才清理，保留副作用和仅用于类型的导入，先核实别名、动态引用及注册入口。

## 条件必读

按变更和审查范围匹配，可多选。落实所选章节的检查项，同一上下文已读且未变的内容复用。不确定先对照同模块最近一两个同类文件，再查相关约定，仍不确定问用户。

- [循环、归组、字典、配表转换](references/tools.md)
- [对象数组声明与 lint](references/arrays.md)
- [新文件、增改声明或注释规范](references/comments.md)
- [新文件顺序、模块 Data/View 排版、脚手架](references/layout.md)
- [命名、类后缀、方法名](references/naming.md)
- [界面生命周期、控制器优先、列表、组件注册、Win 适配](references/ui.md)
- [FGUI 字段、编辑器诊断](references/fgui.md)
- [Data/Mo、养成依赖、事件、多实例、状态与清理](references/data.md)
- [职责分配、封装、资源所有权或编码禁忌审查](references/ownership.md)
- [新增模块必查 ModuleId 登记、编号顺序与主程通知、文本 ID、富文本颜色](references/text.md)
- [功能注册、RelateFnMo 入口图标](references/entry.md)
- [红点、Fn 层级、页签挂载与时序](references/red-dot.md)

活动先用 [acts-module](../acts-module/SKILL.md) 选型并专项自检，副本按 [dungeon-module](../dungeon-module/SKILL.md)。实现功能前的模块定位及新功能、包、FnId、注册变更归档遵循 [my-features](../my-features/SKILL.md)，清单限 MyFeatures/checklists。接已有包先用 [fgui-ui-elements](../fgui-ui-elements/SKILL.md)，命名用 [fgui-ui-naming](../fgui-ui-naming/SKILL.md)。引擎或 FGUI 底层问题必须按 [源码指引](../laya-fgui-engine-source/SKILL.md) 核实。

接协议前读 tool/protofile/*.proto，Protos.ts 只路由给所属领域 Data，跨域使用公开接口、事件或 getter。
