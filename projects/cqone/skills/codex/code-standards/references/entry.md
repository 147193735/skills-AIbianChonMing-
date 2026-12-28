## RelateFnMo 主界面入口图标（硬性）

- 注册或检查 `RelateFnMo` 时，必须先读取目标 Function 行，结合 `zjmArea`（主界面区域）、`belongToFid` / `foldFid`（入口归属/收纳）、`icon` / `iconHasSeason`（图标配置）和实际入口用途判断，不能只照抄相邻注册或因为 FGUI 已配置图标就选 `LIT_NONE`。
- 确认为主界面入口的功能，必须显式 `.setLoadIconType(RelateFnMo.LIT_ACT)`，通过 `FnMo.actBtnUrl` 统一读取 Function 图标；即使同一功能也出现在其他界面的关联按钮中，仍遵循该规则。
- `LIT_NONE` 仅用于确认由 FGUI 提供固定图标、无需加载功能入口图标的场景；不能用它绕过主界面入口缺失或占位的 Function 图标配置。
- Function 入口字段为空、`icon` 为占位值或配置与需求不一致时，先向用户确认入口意图和配置归属；不得擅自修改配表或猜测为主界面入口。
- 代码检查必须同时核对 Function 字段、`RelateFns` 注册及 `RelateFnMo.getIconUrl` 的取图链，报告实际配置依据。


- [ ] 关键注册名须显式书写：不同 FGUI 包、组件或功能分支的注册调用须显式写出完整名称；分支可正常使用 `if` / `else if` / `else`，但禁止通过字符串拼接、动态前缀或通用映射生成 `setUiResName`、`setCustomClass`、Fn 注册等关键注册名。

## 共享注册文件顺延追加（硬性）

新增模块时，Fns、Modules、Protos、FnId、ModuleId、RedDots、RelateFns、ShowRuleConf、BasicViews 等按各自注册区的实际末尾顺延追加。同一模块连续书写，import 放所属分类末尾，已有多行命名导入在列表末尾追加，业务 import 在 FGUI 别名前。禁止按功能相似性、参考模块位置或旧脚手架标记插入历史项之间，保留历史顺序和排版。固定分组按组末尾追加，遇到初始化依赖或固定末项保留约束及其注释（如 RelateFnData.I 必须最后），交付说明依据。用 SVN/Git diff 和上下文逐区核对，另查未跟踪文件。
