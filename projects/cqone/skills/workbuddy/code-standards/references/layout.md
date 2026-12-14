## 新建模块 Data/View 排版

**仅约束「成员书写顺序 / 分区」用于新建或脚手架生成**；改旧文件时勿整文件挪方法（除非用户明确要求重排）。
**注释不在此限**：排版「仅新建」≠ 注释「仅新建」——后续往模块里加方法仍须按「注释规范」写 `/** */`。

分区默认**空行**；方法多或跨职责再加 `//* ************************************************************************` + 分区说明。

### Data（`XxxData`）

1. 静态单例 `I`
2. **字段**（全部 `/** */`；private 缓存 → public 状态）— **不放** getter
3. **父类/生命周期**：`init` → `onLogout`（…）（覆盖方法不加注释）
4. **协议收包**：`onSC…`
5. **协议发包**：`req…`
6. **自定义对外接口**：`get*` / `is*` / **getter** / `open*` / `set*` / `cancel*` 等
7. **私有实现**：`do*` / `send*` / `refresh*` 等内部逻辑
8. **红点**：`RedDotTask` / `RedDotTaskList` 字段 → `update*RedDotsLater` → `update*RedDot`（见「红点」）

### View（`Win` / `Pop` / `UiComp`）

1. 字段：`v*`（不加注释）→ 其它业务成员（加注释）
2. `constructor`（有 `setWinMo` 则紧随其后）
3. **父类生命周期**（固定）：`initUi` → `onAddedToStage` → `onRemovedFromStage` → [`onClose`] → `initData`
4. **刷新**：`refresh*`
5. **自定义交互/业务**：`on*` / `play*` / `render*` 等
6. 其它私有辅助

完整示例见 [reference.md](../reference.md)「新建模块 Data/View 排版」。

---

## 与脚手架协作

新建模块时配合 [laya-module-scaffold](../../laya-module-scaffold/SKILL.md)；本 skill 约束**所有**手写与生成后的修改。
功能交付后配合 [my-features](../../my-features/SKILL.md) 更新个人功能库。

---

通用顺序为静态成员、静态方法、实例成员、构造、普通方法。分区用 `//* ************************************************************************`，小文件可只用空行。
