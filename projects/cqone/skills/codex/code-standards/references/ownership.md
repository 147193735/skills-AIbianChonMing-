## 编码禁忌

- **先查工具类再写**：分组、过滤、求和、配表归组等禁止手写已有工具的等价循环；`Dic.collectValues` 仅用于值快照数组（见「写实现前先查工具类」）
- **自己的事自己做（封装）**：对象自己的状态与副作用由自己管理；父级/编排者只调公开接口，不代清内部细节（见下）
- 不要将 `Po` 直接当信息对象用
- 不写无意义的 get/set 透传
- `Long` 仅在协议域；业务用 `string`（id）或 `number`（数值）
- 非必要不用继承堆叠；优先组合
- 非必要不点 `any` 属性
- 不写废话注释；方法注释精简见「注释规范」；体内只解释非显而易见原因
- **禁止随意改他人代码排版**：修改已有文件时，保持原有方法/成员声明顺序与空白风格；不要为“更符合自己习惯”而上下挪动 `setWinMo`/`initUi` 等方法位置，也不要顺手重排无关 import。此类改动会污染 diff、阻碍 code review 与阅读对比。仅业务必需的增删改应出现在变更中
- **core 禁止游戏领域知识**：`src/script/core` 与具体游戏无关，禁止 `fnId`/`FnId`/`implFnId` 等业务概念。通用工具：数据层 `biz/common/data`（`CommonDataUtil`），视图层 `biz/common/view`（`CommonViewUtil`）。禁止往 `UiUtil` 塞游戏语义。反例：`UiUtil.selectControllerByFnId`（已迁 `CommonViewUtil`）

### 职责边界（自己的事自己做）

封装的实践口诀：类管好自己的状态、展示与清理，外界只编排。

Item、Com、Cell、Mo 都是对象。自己要显示的文案，用手头的基本数据在内部接口里生成。外部只传入 Mo、id、数量、列表下标这类基本数据，不传入已经拼好的文案。

```typescript
// 外部只给基本数据
cell.setData(logMo, idx);

// 文案在对象内部
setData(mo: XxxLogMo, idx: number): void {
    this.vLogTxt.text = mo?.getTxt() || "";
}
```

禁止 Win/Pop 先 `getTxt()` / 拼字符串，再 `setData(text)` 或直接改子组件文本。列表下标这类对象自己拿不到的基本数据可以传入；配色、倒计时、数量格式都在持有数据的对象里做。

**秒刷 / 倒计时**：`SECONDS_CHANGE` 由持有该倒计时 UI 的 Com/Item 自己监听并刷新；Win/Pop 的 `refreshServerTime` 只处理本界面字段（及本层才有的逻辑，如冷却结束切阶段），禁止遍历子组件代跑 CD / 可领交互。详见 [reference.md](../reference.md)「秒刷 / 倒计时归属」。

| 角色 | 该做 | 不该做 |
|------|------|--------|
| `Item` / `Com` / `MvArea` 等子组件 | 用基本数据自己生成文案；自己的缓动 `Tween.clearAll(this)`、特效 `clear`、离台还原；自听秒刷本组件倒计时 | 收外部拼好的字符串；指望 Win 代清本对象上的 Tween 或代刷倒计时 |
| `Win` / `Pop` | 只传 Mo / id / 数量 / 下标，并编排流程；秒刷只刷本界面字段 | `setData(text)`、直接改子组件文案、`Tween.clearAll(子节点)`、代子组件跑秒刷 |
| `Data` / `Mo` | 协议与状态，以及由此推出的展示文案（如 `getTxt()`） | 把展示串交给 View 再传回；用固定 Timer 硬编码子组件动画时长 |

典型反例：关界面后位置错乱——父级 `setXY` 还原但未停子组件缓动，或缓动完成回调在中断后仍执行。正确做法：子组件 `resetFly`/`onRemovedFromStage` 内自清；Win 用 token/`active` 丢弃过期回调。

---
