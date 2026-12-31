## 界面类（extends Win / UiComp）

**控制器页面备注（硬性）**。新增业务控制器、新增页面或调整页序及含义时，逐页填写 FGUI 编辑器「备注」列（含布尔页和默认页）。用中文写明业务状态或显示效果，如 `vCanTransfer` 的「不可转移」「可转移」。控制器 alias、页名 no/yes 和 TS 注释均不能替代。XML 在 controller 下写 `<remark page="0" value="不可转移"/>`、`<remark page="1" value="可转移"/>`。page 按从 0 开始的页面索引填写，即使 `pages="0,no,2,yes"` 也填 0、1，保留原页 ID 和 gear 引用。

**FGUI 控制器切页（硬性）**：多状态默认用 `selectedIndex`，按实际 XML `pages` 中的排列从 0 计数，不把页 ID 当索引；必要时用注释或常量标明含义。布尔两页优先 `UiUtil.selectControllerByBool(controller, value)`（false→0、true→1），先核对页序。禁止无依据写 `selectedPage`、`selectedPageId`；仅确有动态名称或 ID 契约时例外，须说明来源并核对各套资源。

**控制器优先**。有限状态的显隐和样式优先用控制器，即使只有一个空态节点或 XML 尚无绑定。复用语义一致的控制器，否则补控制器和 gear，TS 只切页。已有绑定或通用红点等组件接管的属性不重复控制。保留直接赋值须逐处举证。核对各套资源的初始隐藏属性、双向切换和列表复用，便于资源热更，减少微信小游戏重新提审。

**只执行一次**：`constructor` → `initUi`
**每次 show**：`onAddedToStage`（首次）→ `initData`（每次 show）

| 方法 | 用途 |
|------|------|
| `initUi` | 绑事件、`itemRenderer`、`setCustomClass` |
| `onAddedToStage` | `listenMgr.on` 监听 Data 事件 |
| `initData` | 拉数据、全量刷新 |
| `onRemovedFromStage` | 清理；`listenMgr` 已自动 off；**本类持有的 Tween/Mv 等在此自清** |
| `refreshXxx` | 按数据粒度刷新 |

职责边界详见 [reference.md](../reference.md)「职责边界（自己的事自己做）」。

FGUI：`super(pkg, resName)` + `setCustomClass("GoodsXxxItem", XxxItem)` 与 xml 组件名一致。
**仅注册本包业务组件**；`Btn_a_r` / `Btn_a_y` / `CostCom` / `RelateFnBtn` 等已在 `BasicViews.init()` 全局注册，勿在 Win/Pop 构造函数重复 `setCustomClass`（详见 [reference.md](../reference.md)「setCustomClass 与 BasicViews」）。

注册功能页：`FnMo.reg(FnId.XXX, XxxWin)` in `Fns.ts`；弹窗用 `Wins.ts`。

---


- [ ] **列表默认复用**：可滚动 `GList` 在 `initUi` 里 `setVirtual()`（循环用 `setVirtualAndLoop`）；不可滚动、或必须按 `numChildren` 遍历全部项时才例外（见 reference「复用列表」）

- [ ] **Win 屏幕适配**：新增/改动 Win 界面时，按 `showStrategy` 的 `UiWinPosType` 判断——`FULL_SCREEN`/`SAFE_SCREEN`/`SAFE_SIZE`（`WIN`、`WIN_SIMPLE`、`DOCK*`、`LOWER_POP`、`POP_SIMPLE`、`MSG`、`LOADING`）必须有最外层高级组 + `<relation target="" sidePair="center-center,middle-middle"/>`；`CENTER`/`NONE`（`WIN_POP`、`POP`、`DOCK_TIP`）由框架整体居中，**不需要**做，也不得补（详见 [Win 适配](../../code-check/references/screen.md)）

- [ ] `setCustomClass`：公共组件（`Btn_a_r`/`Btn_a_y`/`CostCom`/`RelateFnBtn`/`ItemCell` 等）已在 `BasicViews.ts` 全局注册，Win/Pop **禁止再注册**；只注册本包业务组件

- [ ] 超设计宽高的列表/区域：FGUI 外包 Com（如 `RewardCom`），`UiUtil.setVFields(com, this)` 挂到 Win，**不新建** Com 类（见 reference「外包 Com + setVFields」）
