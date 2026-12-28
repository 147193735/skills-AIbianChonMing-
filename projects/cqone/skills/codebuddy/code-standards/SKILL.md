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

cqone 业务 TS 禁用原生 `Set`、`Map`（含类型和实例）。按键增删查用 `Dic<V>`，依赖插入顺序用 `LinkedDic<K, V>`，动态成员集合用 `Dic<boolean>`，数组转成员表用 `DicUtil.arrToSetObj()`，对象数组按键索引用 `DicUtil.valueListToObj()`。

对本次范围内全部 `.ts`、`.tsx`（含新增未跟踪文件）按完整标识符 `\b(Set|Map)\b` 搜索并逐处核实。覆盖构造、字段、局部变量、参数、返回类型、类型别名及嵌套泛型，排除注释、字符串、同名非原生符号和 `.set()`、`.map()`。交付前复扫修改文件。

- 按任务逐项核对下列通则及命中专项。小范围修改沿用相邻风格，不移动成员、不重排无关 import、不顺手格式化。覆盖签名含可选参数须与父类一致。
- 禁重复 import、无意义透传和不必要的 any 或继承，优先组合。Po 不当 Mo，Long 限协议域，业务 id 用 string、数值用 number（id?.toString / Long.fromString，Long.toNumberOrZero / Long.fromNumber）。通用业务放 biz/common/data 或 view，core 与 UiUtil 禁放 FnId 等游戏语义。
- 循环、分组、过滤、求和、配表转换先查 core/util 和 ActDataUtil，已有接口直接复用。collectValues 仅供值快照，勿为取首个或猜组使用。
- 对象自管状态、展示和清理。只传 Mo、id、数量或下标，子组件自听 SECONDS_CHANGE，自清 Tween、Mv 等资源，Win 只编排。
- 沿用模块域词和类后缀，布尔优先 is/has/can/need/allow getter，收协议 on + 去 Po 的协议名，发 req，刷新 refresh，事件 on。包名、组件、Fn 等关键注册名逐分支显式写全，禁止拼接或映射。
- 新文件 import 在类头上方，类头含说明、@author zhangyongkang、@since yyyy-MM-dd。新增成员、常量、本类方法（含 private、getter）和改动签名写精简单行 /** 职责 */，少用 @param/@return。覆盖方法不加，v* 不自动补，保留人工注释。旧代码不补无关注释。体内只解释隐含原因，操作提醒和坑写在对话。
- 改动逻辑时同步核对受影响的旧注释。写清适用对象、触发时机、条件和边界，避免把单个回调的行为描述成全局规则。检查时报告过时、有歧义或对话提示型的注释及未使用的 import，默认不改代码。仅在用户明确要求修改时才清理，保留副作用和仅用于类型的导入，先核实别名、动态引用及注册入口。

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

## 新增同级项顺延追加

扩展已有功能时，独立的同级项追加到所属代码块末尾，保留历史顺序；引用的旧功能是实现参考，不是插入位置。新增 switch case 接在最后一个普通 case 后，新增 else if 接在最后一个条件分支后，保留末尾 default / else。仅在匹配优先级、贯穿执行或初始化依赖确实要求时调整落点。交付前看差异，确认新项没有夹在两个原本相邻的独立项之间。

## 共享注册文件顺延追加（硬性）

新增模块时，Fns、Modules、Protos、FnId、ModuleId、RedDots、RelateFns、ShowRuleConf、BasicViews 等按各自注册区的实际末尾顺延追加。同一模块连续书写，import 放所属分类末尾，已有多行命名导入在列表末尾追加，业务 import 在 FGUI 别名前。禁止按功能相似性、参考模块位置或旧脚手架标记插入历史项之间，保留历史顺序和排版。固定分组按组末尾追加，遇到初始化依赖或固定末项保留约束及其注释（如 RelateFnData.I 必须最后），交付说明依据。用 SVN/Git diff 和上下文逐区核对，另查未跟踪文件。

## 集合对象与列表渲染职责

集合有独立编号、进度、排序或提醒规则时，核对是否应由集合 Mo 持有成员与派生判断。纯展示数组不强制建类。Win/Pop 负责选中、切页和绑定，将 Mo、下标、数量交给 Item/Tab 自行生成文案、显示红点和切换内部控制器。单项领取等状态由 Mo 按枚举判断。复刻前对照现行规范，保留业务语义，避免沿用参考实现的职责越界。

## 多个功能共用展示规则

- 窗口已有 `setWinMo` 等初始化分支时，把本次绑定期间固定的展示规则与资源注册放在同一分支。两种行为优先使用含义明确的布尔字段，每次绑定先重置默认值。列表渲染和频繁刷新直接读取该字段，避免重复枚举同一组 FnId。
- 初始化时多个 ID 共用同一段逻辑，可用连续的 `case`。只需判断固定集合且没有合适的初始化分支时，可复用静态只读集合，避免每次渲染临时创建数组或字典。多种独立算法可拆为策略方法。
- 仅缓存绑定期间不变的规则。物品品质、库存、活动状态等动态数据按当前对象读取。保留默认分支和个别活动的特殊回退，验证切换绑定后旧状态不会残留。

组件自行维护其操作状态并提供只读查询。例如抽奖容器负责播放、停止和复位，窗口读取播放状态来限制操作，按结束事件处理领奖。窗口和 Data 不重复维护播放标记。待领奖活动编号等业务信息由业务层保存，不用它推断动画是否播放。

同一变量或属性按至少 3 个明确取值做互斥的严格等值分派时，优先使用 `switch`。按取值计数，不把兜底分支算作一个取值；某个取值直接返回也算。范围判断、复合条件、独立前置校验及可同时执行的判断保留 `if`。
