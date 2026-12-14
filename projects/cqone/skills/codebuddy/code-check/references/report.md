## 报告格式

### 代码定位：只用引用块（硬性）

报告里每一处代码位置，**只能**用「起止行引用块」给出，示例：

```154:159:src/script/acts/summerTreasure/view/ActSummerTreasureWin.ts
        this.updateItems();
        this.updateGoals();
        this.refreshRecord();
```

规则：

- 头部为 `起行:止行:相对工程根的路径`（如 `src/script/...`），块内贴该区间代码，**1～6 行够用即可**。
- **禁止**内联 `path:行号`、`path:154~161`、`path:line:col` 等一切行内写法——IDE 渲染器不识别，点了不会跳转；遇到历史报告里的行内写法，重发时必须改写。
- 同一文件的相邻位置合并成一个引用块；次要信息可只提文件名、不给块，但不得退化成内联路径。

### 各小节写法

````markdown
## 代码检查：<范围>

### 结论
<一句话：有/无必须改项；性能与复用各几条；提示注释处理情况；FGUI 适配有几处必须改、几处按 CENTER/NONE 不必改>

### 状态清理与副本专项
- 状态清理（已通过 / 必须改 / 不适用，附字段与链路，说明未验证点）
- 副本专项（已通过 / 必须改 / 不适用 / 未验证，附适用 D 编号、证据与联调缺口或不适用原因）

### 必须改
- 问题一句话（`类#方法`）
```154:157:src/…/ActSummerTreasureWin.ts
<code>
```
  建议一句话

### 建议改
- 问题一句话（`类#方法`）
```36:39:src/…/ActSummerTreasureGoalGroupMo.ts
<code>
```
  建议一句话

### 复用机会
- 手写了 X → 应用 `Y.zzz`
```105:111:src/…/ActSummerTreasureGroupMo.ts
<code>
```

### 对话提示型注释（可选）
- 原注释大意 — 建议删除或已按要求删除
```25:25:src/…/ActSummerTreasureRankPop.ts
<code>
```

### FGUI 屏幕适配（顺带，见清单 G）
- `<pkg>/<组件>`（`<策略名>` → `UiWinPosType.<X>`）— **必须改**：缺最外层高级组容器居中，需加 `<relation target="" sidePair="center-center,middle-middle"/>`
- `<pkg>/<组件>`（`WIN_POP` → `CENTER`）— **不必改**：框架整体居中，内部按设计尺寸定位

### 已通过（可选，极短）
- …（底层已幂等的项在这里一句带过；提到具体位置时同样用引用块）
````

无问题写「未发现必须改项」，可列 1～2 条观察，勿凑数。

---
