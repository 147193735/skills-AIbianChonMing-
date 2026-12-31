### G. FGUI 屏幕适配（Win 类界面，顺带查，硬性）

**只查 Win 类界面**（`XxxWin` 及其加载的主组件），**不查** Pop / Item / Li / Com。

判定顺序（先定 `posType` 再谈改不改）：

1. 在 `XxxWin.ts` 取 `showStrategy`（`WinShowStrategy.*`），查 `src/script/biz/fn/data/WinShowStrategy.ts` 得到 `UiWinPosType`。
2. 打开 `fgui/assets/<pkg>/<组件>.xml`，找**顶层** `<group ... advanced="true">`（无 `group="..."` 属性），看其 `<relation>` 是否为 `target=""` 且 `sidePair` 含 `center-center` 与 `middle-middle`。

| `UiWinPosType` | 对应策略 | 是否必须改 |
|----------------|----------|-----------|
| `FULL_SCREEN` / `SAFE_SCREEN` / `SAFE_SIZE` | `WIN`、`WIN_SIMPLE`、`DOCK`、`DOCK_LOWER/UPPER`、`LOWER_POP`、`POP_SIMPLE`、`MSG`、`LOADING` | **必须改**：缺最外层高级组或缺少 `center-center,middle-middle` → 列进「必须改」 |
| `CENTER` / `NONE` | `WIN_POP`、`POP`、`DOCK_TIP` | **不必改**：框架 `UiWinShowStrategy.layoutWin` 已整体居中（`setXY((layer.width-win.width)/2, …)`），内部按设计尺寸定位；再加容器居中会与框架居中叠加/冲突 |

- [ ] 范围内每个 Win 组件按上表过一遍
- [ ] **报告必须带「必须改 / 不必改」标签与一句原因**，禁止仅因缺少居中关系把 `WIN_POP`/`POP` 类界面当缺陷报
- [ ] 不必改项只写进「已通过」一句，不进「必须改」

依据（`UiWinShowStrategy.layoutWin`）：

```207:211:src/script/core/ui/UiWinShowStrategy.ts
        case UiWinPosType.CENTER:
            win.ensureSizeCorrect();
            win.setXY((this.layer.width - win.width) / 2, (this.layer.height - win.height) / 2);
```

---

- [ ] 窗口职责与后缀必查：功能页 `Win`、弹窗 `Pop`。仅改 XML 或切换策略也按实际交互复核；`WIN_POP` / `POP` 居中弹窗不能因继承 Win 或注册在 Fns 而用 `Win`。与适配分开报告，错配列「必须改」。
