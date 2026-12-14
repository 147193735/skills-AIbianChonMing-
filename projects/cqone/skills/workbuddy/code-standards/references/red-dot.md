## 红点（硬性）

**以后 Data 层红点一律走 `RedDotTask`（或多任务用 `RedDotTaskList`）**，与界面刷新双通道分离。

| 要求 | 说明 |
|------|------|
| 必须用 | `new RedDotTask(name, () => this.updateXxxRedDot())` + `runLater()` |
| 禁止 | Data 里用 `Timer.frameOnce` / `Timer.once` 延迟刷红点 |
| **init 不刷依赖后端态的红点** | `ModuleData.init` 在功能协议推送之前（见下）；`init` 只注册监听/读表，红点在 `onSC…` / 背包等数据就绪后再 `runLater` |
| 双通道 | `eventChangeLater()` → 界面听 `EventType.change`；红点 → `update*RedDotsLater()` → `task.runLater()` |
| 分任务 | 背包等只影响抽奖时，只 `drawRedDotTask.runLater()`，勿连带重算无关达标红点 |
| 少算 | 聚合用 `dict.values.some`，勿 `getXxxArr()`（含排序）再 `some` |

### RedDots.ts 挂载（硬性，防页签串红点）

注册 / 改 `FnId`、`RedDots.ts` 时**先判断关系**，再写 `createChildOfFn` / `addChild`：

| 关系 | 正确挂法 | 禁止 |
|------|----------|------|
| **同 Fn 多子红点**（如仙宫抽奖+达标都在同一 Fn） | 多个 `createChildOfFn(同一FnId)` | — |
| **兄弟页签各自独立 Fn**（如主玩法 `…01` + 累抽 `…02`） | 各 `createChildOfFn(自己的FnId)`；页签红点互不影响 | `getByFn(主玩法).addChild(getByFn(累抽))` |
| **父入口汇总**（如 `…00` ENTRY） | 优先靠 Function 表父子；不要为「入口要亮」把兄弟页签互相挂 | 把 GOAL Fn 挂到主 Win Fn |

**反例（至尊秘宝）**：GOAL 已是独立页签 Fn，却 `ZHIZUN_TREASURE.addChild(ZHIZUN_TREASURE_GOAL)` → 累抽亮红点时主玩法页签也亮。
**对照蓝本时**：先看对方 GOAL 是否**同一 Fn**，再抄挂载；改 Fn 分层（ENTRY/主/Goal）后必须重审 `RedDots`。

**时序（已确认）**：`Main.initModules` → 各 `ModuleData.init()`，发生在 `LoginData.onPreloadBaseOk`；进游戏后 `tryStartGame` 才 `resumeReceive`，随后才有功能 `SC…` 推送与 `SCProtocolPutSuc`/`afterLoginReqs`。故 `init` 时 `useTimes`/背包等常为默认值，立刻算红点无意义甚至会误亮。

参考实现：`XiangongTreasureData`、`PillData`、`GodOriginData`、`ItemCraftData`。细则见 [reference.md](../reference.md)「红点」。

---
