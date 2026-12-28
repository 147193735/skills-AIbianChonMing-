## 界面类（extends Win / UiComp）

**控制器优先**。同一状态控制多个互斥节点时，即使 XML 暂无绑定，也应优先添加控制器和 gear，TS 只切页。检查两向切换、初始隐藏属性及列表复用。元素显隐、样式等表现优先由 FGUI 控制器管理，业务代码只切换状态。已绑定的属性避免再用 visible 等重复控制，便于资源热更，减少微信小游戏因代码改动重新提审。 先核对各套资源的绑定和空状态。控制器难以表达的独立条件可由代码处理。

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
