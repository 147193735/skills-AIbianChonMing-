## 写实现前先查工具类（硬性）

写循环、分组、过滤、求和、配表归组、字典转换之前，**先找已有公开方法再写**。有等价接口就调用，禁止再手写同样的循环。

1. 按动词在 `src/script/core/util/` 搜：`ArrayUtil`、`DicUtil`、`ObjectUtil`、`StringUtil`、`MathUtil`、`DateUtil`。
2. 活动配表按 `activityGroup` 归组：先用 `ActDataUtil.cosToArrDic` / `cosToDic`；Goal 全量/增量用 `resetGoalsX` / `updateGoalsX`（旧模板 `resetGoals` / `updateGoals`）。一行一个 Mo 的组继续 `super.initCos()`，只有「一组多行只建一个 Mo」才重写 `initCos`。
3. 同模块或相邻活动已有调用，照抄那个接口。
4. 语义对不上才手写，并在回复里说明为什么没复用。

对照表：[code-check reference「常用工具」](../../code-check/reference.md)。

### `Dic` / `LinkedDic.collectValues`（硬性）

`collectValues()` **会分配新数组**，只在「需要值的快照数组」时用（再 sort、按下标扫、交给外部缓存）。

| 场景 | 做法 |
|------|------|
| 需要全部值组成数组后再排序/下标访问 | `collectValues()`（或 `LinkedDic.values` 只读；要副本再用 collect） |
| 遍历处理每个值 | `eachValue`；`LinkedDic` 可直接扫 `values` |
| 按 key 取一个值 | `get(key)` |
| 只想拿「某一个」值（如 `[0]`） | **禁止** `collectValues()?.[0]`；无业务 key 则重新设计，勿用无序 Dic 猜第一个 |
| `ActMo` / `actGroup` 缺失 | **禁止**用配表 `collectValues` 猜组；直接返回 `null` |

反例：`actGroup ?? growLevelCoDict.collectValues()?.[0]?.[0]?.activityGroup`（福树曾误用）。正例：`ItemData.getSameLvEquipItemCoGroups` 对 `groupBy` 结果 `collectValues` 后再按等级 sort。

---
