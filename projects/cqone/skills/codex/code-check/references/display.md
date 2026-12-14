## 富文本颜色工具复用（必查）

- [ ] 检查 TypeScript 富文本赋值是否手写 `[color=...]...[/color]`，或硬编码 `Colors` 已有颜色值；存在时报告为统一工具复用问题，不能仅验证显示颜色正确。
- [ ] 固定颜色使用 `Ubb.color(Colors.GREEN, text)` 等统一工具与对应颜色常量；按达标状态着色使用 `CommonDataUtil.setColor(content, isPass)`，不为固定颜色伪造达标条件。
- [ ] 仅给目标片段着色，例如“已累计1次”只给数字调用颜色工具；默认只报告，用户要求修改时再修正。

## RelateFnMo 主界面入口图标（硬性）

- 注册或检查 `RelateFnMo` 时，必须先读取目标 Function 行，结合 `zjmArea`（主界面区域）、`belongToFid` / `foldFid`（入口归属/收纳）、`icon` / `iconHasSeason`（图标配置）和实际入口用途判断，不能只照抄相邻注册或因为 FGUI 已配置图标就选 `LIT_NONE`。
- 确认为主界面入口的功能，必须显式 `.setLoadIconType(RelateFnMo.LIT_ACT)`，通过 `FnMo.actBtnUrl` 统一读取 Function 图标；即使同一功能也出现在其他界面的关联按钮中，仍遵循该规则。
- `LIT_NONE` 仅用于确认由 FGUI 提供固定图标、无需加载功能入口图标的场景；不能用它绕过主界面入口缺失或占位的 Function 图标配置。
- Function 入口字段为空、`icon` 为占位值或配置与需求不一致时，先向用户确认入口意图和配置归属；不得擅自修改配表或猜测为主界面入口。
- 代码检查必须同时核对 Function 字段、`RelateFns` 注册及 `RelateFnMo.getIconUrl` 的取图链，报告实际配置依据。
