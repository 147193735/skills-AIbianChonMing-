## 新建前差异表（必确认）

| 层 | 新活动默认 | 例外 |
|----|------------|------|
| 壳 | **必须** `ActWin` + 挂 `ActFn` / 走 `ActData` 开闭与倒计时 | 非活动入口窗另议 |
| Data 模板 | **优先** `CommonActDataX` + `CommonActGroupMoX` + `CommonActMoX`（Goal 用 `CommonActGoalMoX`） | 排行/公告等 → `ModuleData`；用户明确抄老 → 可 `CommonActData` |
| 主键 | X：`activityId`；旧 Common：`actFnId` | 与选定模板一致，勿混用 |
| 双组 | 玩法有「抽/买」+「累计达标」时拆两个 GroupMo | 单列表达标可一组 |

### 玩法族 → 参考模块

| 玩法族 | Data 建议 | 参考路径 |
|--------|-----------|----------|
| 抽奖 / 转盘 + 累计 | `CommonAct*X` | `src/script/acts/treasureVault/` |
| 进度 / 达标列表（新） | `CommonAct*X` | `src/script/acts/progress/` |
| 登录 / 日充等老达标 | 抄老时可用 `CommonAct*` | `src/script/acts/login/`、`dailyRecharge/` |
| 礼包 / 商店 | 视配置行形态；能套则 X/Common，否则自管 | `shop/`、`secKillGift/` |
| 排行 | `ModuleData` + 排行基类 | `src/script/acts/dailyRank/` |
| 公告 / 特殊 | `ModuleData` | `src/script/acts/notice/` |

**不强制**存量活动迁到 X。

---
