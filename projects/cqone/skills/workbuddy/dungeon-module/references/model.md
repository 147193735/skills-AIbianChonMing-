## 业务理解模型

把副本视为“配置定义的玩法接入既有业务状态机”，先按四层阅读：配置真值（SceneType/Scene/Monster/GamePlayTimes/SceneFnTypeConf）、客户端运行态（SceneMo、Boss/玩法 Data、实例与事件）、业务操作（入口门禁、次数、协议请求与领域 Data）、结果与生命周期（DungeonResultMo、四条结算工作流、换场景、重连与清理）。确认 `sceneTypeId`、`sceneId`、`sceneUid`、怪物配置 id/实体 id、`PlayId` 不混用；协议由所属领域 Data 接收，业务只调用公开入口；战斗/AI/寻路/同步只读调用。阅读新玩法固定顺序：个人目录 → SceneFnTypeConf → 配置关系 → 入口真实请求 → 协议 Data → DungeonResultMo/退出 → 重连与清理。详情优先记录复用决策和因果关系，不只抄类名。

Boss 玩法要区分面板 BossMonsterMo、场内实体/compete、上轮奖励归属、当前归属和 BossOwnerMo；复活时间按现有 Mo 的秒时间戳使用，Boss 复活与玩家复活分属不同 Data。父子场景要核对 parentSceneType、NPC 路径和实例，NPC 进入分支不保证 enterCallback；按怪扣次时由 `MonsterCo.gamePlayTimesId` 决定真实 PlayId。名称带“塔”不代表 `isTowerScene`，必须以 SceneFnTypeConf 和实际玩法 Data 为证据。

核对 Boss/归属协议时先判断全量还是增量：多 Boss 状态更新可能先清目标范围再写入，空全量代表当前无条目；归属全量会清缓存，归属增量只覆盖本次怪物。同步检查秒/毫秒转换、作用域及重连/登出清理。

玩法选型先看：独立入口/专用 Data → `parentSceneType` → `reduceType` 按怪次数 → `isTowerScene` → 组队/协助 → Boss 归属/复活 → 普通公共链。名称不能替代这些配置和协议证据。

按 Dungeon.md 的“开发一个副本的必要流程”执行，核心为：

- 明确单人/组队、时间/跨服、场景/实例、扣次与倍数、扫荡/协助、结算/返回、场内 HUD；资料不足且影响实现时才追问，已有用户确认不重复提问。
- 核对 FnId → Win/FGUI、SceneTypeId → SceneTypeCo、sceneId → SceneCo、sceneUid、PlayId → GamePlayTimes 及协议，标识不能互换，新增 ID 与配置/服务端协调。
- 优先复用 DungeonData/PlayData/BossData 和公共组件。独立入口才补 Fns；新增 Data/回包才补 Modules/Protos；新结算窗才补 Wins/WinId。公共注册已存在，不要求重复注册。
- 新场景类型补 SceneTypeId 与 SceneFnTypeConf；小地图、场内次数/层数、倒计时、结果窗口/文字、关闭动作优先在 SceneFnTypeConf 配置。
- 复用 `DungeonChallengeCom` / `DungeonSweepCom` 与 `checkDungeonChallengeTimes → goToChallengeBoss → NPC/reqChallenge → SceneData`；自定义挑战回调需核对实际接管的门禁。组队保持专用开战协议与队长权限。
- PlayData 从 GamePlayTimes 自动建立 PlayMo，Plays 主要扩展次数回调/红点；可复用现有 PlayId。`reduceType === 1` 时按 Monster.gamePlayTimesId 解析次数，不能固定用 SceneFnType.playId。
- 结算尽量转换 DungeonResultMo 后进入 executeWorkFlowByResultMo；保留协助 → 扫荡 → 成功 → 失败优先级、命令完成、下一层中断、退出和切场景回调。
- 根据需求接红点、助手/倍数、特权、复活/提醒、协助和玩法说明；不强制每个副本都增加这些分支。
- 交付前执行入口页专项检查、适当编译/校验及可用的客户端联调，更新 MyFeatures。清单仅放 MyFeatures/checklists，不提交仓库，除非用户要求提交。
