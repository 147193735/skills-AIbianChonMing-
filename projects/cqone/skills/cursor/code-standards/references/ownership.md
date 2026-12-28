## 编码禁忌

- **自己的事自己做（封装）**：对象自己的状态与副作用由自己管理；父级/编排者只调公开接口，不代清内部细节（见下）
- **避免过度封装**：对已有枚举/阶段字段不要再包一层无信息量的 `is/can/getTip`（见下「过度封装」）
- 不要将 `Po` 直接当信息对象用
- 不写无意义的 get/set 透传
- `Long` 仅在协议域；业务用 `string`（id）或 `number`（数值）
- 非必要不用继承堆叠；优先组合
- 非必要不点 `any` 属性
- 不写废话注释；方法注释精简见「注释规范」；体内只解释非显而易见原因
- **禁止随意改他人代码排版**：修改已有文件时，保持原有方法/成员声明顺序与空白风格；不要为“更符合自己习惯”而上下挪动 `setWinMo`/`initUi` 等方法位置，也不要顺手重排无关 import。此类改动会污染 diff、阻碍 code review 与阅读对比。仅业务必需的增删改应出现在变更中
- **core 禁止游戏领域知识**：`src/script/core` 与具体游戏无关，禁止 `fnId`/`FnId`/`implFnId` 等业务概念。通用工具：数据层 `biz/common/data`（`CommonDataUtil`），视图层 `biz/common/view`（`CommonViewUtil`）。禁止往 `UiUtil` 塞游戏语义。反例：`UiUtil.selectControllerByFnId`（已迁 `CommonViewUtil`）

### 职责边界（自己的事自己做）

封装的实践口诀：类管好自己的状态与清理，外界只编排。

| 角色 | 该做 | 不该做 |
|------|------|--------|
| `Item` / `Com` / `MvArea` 等子组件 | 自己的缓动 `Tween.clearAll(this)`、特效 `clear`、离台 `onRemovedFromStage` 还原 | 指望 Win 代清本对象上的 Tween |
| `Win` / `Pop` | 流程编排（何时 `flyTo` / 播 mv / 发协议）、作废过期回调 | `Tween.clearAll(子节点)`、替子组件记 origin/清资源 |
| `Data` | 协议与状态；动画结束由 Win 回调再发包 | 用固定 Timer 硬编码子组件动画时长（真动画应由 View 驱动） |

典型反例：关界面后位置错乱——父级 `setXY` 还原但未停子组件缓动，或缓动完成回调在中断后仍执行。正确做法：子组件 `resetFly`/`onRemovedFromStage` 内自清；Win 用 token/`active` 丢弃过期回调。

### 过度封装（无意义间接层）

已有**明确枚举/阶段数值字段**时，优先直接比较常量；不要再包一层只做同一比较的 getter/方法。

```typescript
// ❌ 冗余：与 stage 表达同一事实，读者要猜以谁为准
get isRipe(): boolean { return this.stage >= STAGE_RIPE; }
get isInCoolDown(): boolean { return this.stage === STAGE_COOLDOWN; }
get canGrowAction(): boolean { return !this.isInCoolDown && !this.isRipe; }
getGrowActionBlockTip(): string { ... } // Data 里直接比 stage 即可

// ✅ 调用方直接用字段
if (mo.stage === STAGE_COOLDOWN) { ... }
if (mo.stage >= STAGE_RIPE) { ... }
if (mo.stage > STAGE_COOLDOWN && mo.stage < STAGE_RIPE) { ... }
if (mo.rechargeState === PRIVILEGE_STATE_CAN_GAIN) { ... }
```

**允许保留**的封装（有信息增量）：

- 组合多条件的业务判断：`canHarvest`（`hasFruit &&` 时间到）
- 需计算的展示值：`coolDownLeftSec`
- 需查表/遍历的结果：`canGainStage`（内部扫配置）

**禁止**：同一事实用时间戳、`stage`、`isXxx` 多套并存；过早抽 tip/can 接口却只有一处调用。

---


- [ ] **避免过度封装**：已有明确枚举/阶段字段（如 `stage`、`rechargeState`）时，调用方直接比较常量；禁止再包一层仅透传比较的 `isXxx`/`canXxx`/`getXxxTip`（见「过度封装」）

## 集合对象与列表渲染职责

集合有独立编号、进度、排序或提醒规则时，核对是否应由集合 Mo 持有成员与派生判断。纯展示数组不强制建类。Win/Pop 负责选中、切页和绑定，将 Mo、下标、数量交给 Item/Tab 自行生成文案、显示红点和切换内部控制器。单项领取等状态由 Mo 按枚举判断。复刻前对照现行规范，保留业务语义，避免沿用参考实现的职责越界。

组件自行维护其操作状态并提供只读查询。例如抽奖容器负责播放、停止和复位，窗口读取播放状态来限制操作，按结束事件处理领奖。窗口和 Data 不重复维护播放标记。待领奖活动编号等业务信息由业务层保存，不用它推断动画是否播放。
