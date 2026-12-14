## 跟链防误报（硬性）

业务侧看似每次都重做的调用，底层常已做幂等。**未看 callee 源码不得报「重复/浪费」**。

| 场景 | 动作 |
|------|------|
| `playLoop` / `setUrl` / `play` / loader | codegraph 跟到 `MvArea`→`UiMv.setUrl` 等；同 url 已 early-return 则**不报** |
| `setData` / `refresh` / `numItems` | 跟到列表/组件是否同数据跳过或虚拟复用 |
| `eventLater` / `runLater` / `RedDotTask` | 确认是否队列去重，再谈「重复刷」 |
| 「手写了 X，该用 Y」 | codegraph/搜确认 Y 的 API 与语义匹配后再报复用 |
| 「过度封装」 | 打开 getter/方法体：仅 `return this.field === CONST` / `!this.field` / 透传另一 getter → 报；组合多条件/查表/算时间 → **不报** |
| 「无用代码」 | 全文搜零引用 → **写入「建议删除」**，**禁止当场删**；用户审核同意后再删。协议 `onSC*`/`req*`、Fns·Wins·Protos·`setCustomClass`、父类空钩子 → **不进建议删除**。零引用的预留/资源 API（`open*Win`、MvRes、TITLES、`get*Cos` 等）**仍进建议删除**，标「预留/资源，审核慎删」 |

跟链后若底层已防护：写进「已通过」一句即可，勿塞进建议改。
---

## 检查清单

### A. 数据结构与遍历

- [ ] 频繁遍历用 `LinkedDic`（`.values` / `.keys`），避免热路径上对大 `Dic` 做 `for-in`
- [ ] 勿对 `Dic` 假装有 `.keys`（只有 `LinkedDic` 有）
- [ ] 聚合判断用 `dict.values.some` / 直接字段，**禁止** `getXxxArr()`（含排序）再 `some` 做红点/可见性
- [ ] 能 O(1) 字典查的不要线性扫全表；能增量更新的不要每次全量重建

### B. 算法与重复计算

- [ ] 嵌套循环是否可改为字典 / 一次遍历
- [ ] 同一次刷新内是否重复 `getRewardMos` / `filter` / `sort` 同一批数据（应缓存局部变量）
- [ ] `refresh*` / `itemRenderer` / `enterFrame` 路径是否做了不必要的分配（临时大数组、反复 `new`）
- [ ] 协议回包是否触发多余全量 UI 刷新（能局部刷则局部刷）

### 状态生命周期与清理（所有模块必查）

- [ ] 适用于活动与非活动模块：逐项列出 Data / Mo 的自定义运行时字段、实例数据、集合、缓存及挂起请求/回调状态，核对其应有的清理生命周期；不能只检查 Timer / 监听。
- [ ] 跟到基类与实际调用链，确认登出、重连、全量重置、跨天/换期及对象复用时，实例清理方法或扩展钩子确实恢复应重置字段。仅调用 `super.onLogout()` / `resetData()` 不代表子类状态已清理；活动 Mo 按所继承模板核对 `clearData` / `clearDataExt`，非活动模块使用各自生命周期接口，勿强套活动钩子。
- [ ] 全量协议的空数组、null、缺省字段及部分条目缺失，必须按协议语义检查旧状态是否清除；增量协议的缺失字段不能误当全量清空。跨天、换期仅重置相应作用域，不能误清配置、跨日保留值或按约定需保留的重连状态。
- [ ] 清理后检查 UI 通知与红点/派生缓存失效是否到位；普通无参数据刷新默认 `eventChangeLater()` + `EventType.change`，只有独立业务语义/参数或明确时序需要时才使用专用事件或同步通知。
- [ ] 报告必须明确写出「状态清理：已通过 / 必须改 / 不适用」及检查到的调用链、字段或原因；静态链路无法确认时说明未验证点，不凭方法名断言已清理。修改清理逻辑后优先验证旧状态→空全量、完整全量→部分全量、增量保留和登出/重连等适用场景。

### C. 定时器 / 事件 / 红点

- [ ] Data 层红点必须 `RedDotTask` / `runLater`，禁止 `Timer.frameOnce`/`Timer.once` 刷红点
- [ ] `eventChangeLater` 与红点 `runLater` 分离；勿用刷新界面代替刷红点
- [ ] 监听用 `listenMgr`；离台/登出路径能清掉自己加的 Timer/Tween

### D. 是否复用通用方法（优先用现成的）

发现手写逻辑时，先对照 [reference.md](../reference.md)「常用工具」与同模块先例，确认是否已有：

| 场景 | 优先 |
|------|------|
| 数组遍历/过滤/求和/池化长度 | `ArrayUtil` |
| 分组、arr↔set、建字典 | `DicUtil` |
| 字典存取、有序遍历 | `Dic` / `LinkedDic` |
| 延迟回调、去重 later | `Callback`、`EventDispatcher.eventLater` |
| UI 子节点 `v*` 挂载 | `UiUtil.setVFields` |
| 列表渲染回调 | `Callback.get` |
| 活动配置按 `activityGroup` | `ActDataUtil` / `CommonAct*X` |
| 倒计时文案等 | `CountdownUtil` 等 base 工具 |

手写等价实现 → 报「未复用」，并指出应对工具/先例路径。
