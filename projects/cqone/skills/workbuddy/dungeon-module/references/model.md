## 业务理解模型

把副本视为“配置定义的玩法接入既有业务状态机”，先按四层阅读：配置真值（SceneType/Scene/Monster/GamePlayTimes/SceneTypeFnFoReg）、客户端运行态（SceneMo、Boss/玩法 Data、实例与事件）、业务操作（入口门禁、次数、协议请求与领域 Data）、结果与生命周期（DungeonResultMo、四条结算工作流、换场景、重连与清理）。确认 `sceneTypeId`、`sceneId`、`sceneUid`、怪物配置 id/实体 id、`PlayId` 不混用；协议由所属领域 Data 接收，业务只调用公开入口；战斗/AI/寻路/同步只读调用。阅读新玩法固定顺序：个人目录 → SceneTypeFnFoReg → 配置关系 → 入口真实请求 → 协议 Data → DungeonResultMo/退出 → 重连与清理。详情优先记录复用决策和因果关系，不只抄类名。

Boss 玩法要区分面板 BossMonsterMo、场内实体/compete、上轮奖励归属、当前归属和 BossOwnerMo；复活时间按现有 Mo 的秒时间戳使用，Boss 复活与玩家复活分属不同 Data。父子场景要核对 parentSceneTypeId、NPC 路径和实例，NPC 进入分支不保证 enterCallback；按怪扣次时由 `MonsterCo.gamePlayTimesId` 决定真实 PlayId。名称带“塔”不代表 `isTowerScene`，必须以 SceneTypeFnFoReg 和实际玩法 Data 为证据。

核对 Boss/归属协议时先判断全量还是增量：多 Boss 状态更新可能先清目标范围再写入，空全量代表当前无条目；归属全量会清缓存，归属增量只覆盖本次怪物。同步检查秒/毫秒转换、作用域及重连/登出清理。

玩法选型先看：独立入口/专用 Data → `parentSceneTypeId` → `reduceType` 按怪次数 → `isTowerScene` 与 `dungeonWin.isTower()` → 组队/协助 → Boss 归属/复活 → 普通公共链。名称不能替代这些配置和协议证据。

按 Dungeon.md 的“开发一个副本的必要流程”执行，核心为：

- 明确单人/组队、时间/跨服、场景/实例、扣次与倍数、扫荡/协助、结算/返回、场内 HUD；资料不足且影响实现时才追问，已有用户确认不重复提问。
- 核对 FnId → Win/FGUI、SceneTypeId → SceneTypeCo、sceneId → SceneCo、sceneUid、PlayId → GamePlayTimes 及协议，标识不能互换，新增 ID 与配置/服务端协调。
- 多个 FnId 逐个追到调用点，不按配置名称批量注册。例：神兵塔主窗、预览窗在 `Fns` 注册，`SceneTypeFnFoReg` 关联主 FnId；排行 FnId 用于 `RankData`，排行弹窗由 `GodWeaponTowerWin` 经 `showWin` 打开，实际注册见 `Wins` 的 WinId。
- 优先复用 DungeonData/PlayData/BossData 和公共组件。独立入口才补 Fns；新增 Data/回包才补 Modules/Protos；新结算窗才补 Wins/WinId。公共注册已存在，不要求重复注册。
- 新场景类型补 SceneTypeId 与 SceneTypeFnFoReg；小地图、场内次数/层数、倒计时、结果窗口/文字、关闭动作优先在 SceneTypeFnFoReg 配置。
- 占位场景待真实配置齐备再注册。`SceneTypeFnFo` 构造即写入 insDic/insArr；`DungeonData.initData` 遍历 insArr，按 `dungeonWin.isTower()` 建塔，不以 `isTowerScene` 为开关。`ALL_LINE` 缺少对应 SceneCo 分组时，`DungeonTowerSetMo.buildMos` 会对缺失的数组调用 forEach；只隐藏入口不能隔离初始化。
- `DungeonTowerSetMo` 的 `ALL_LINE`：`getTargetMo()` 未通关取首关，有进度取下一关，末关回退到最高已通关关卡；`getSweepSceneCo()` 取最高已通关关卡，未通关无目标。`isCurFloorSweepRedDot` 有进度时比较挑战目标的 floorNum 并检查 oldSweepPlayId 剩余次数。若需求标记实际扫荡层，改用扫荡关卡的 floorNum 核对并保留次数条件，不直接套该方法。
- 复用 `DungeonChallengeCom` / `DungeonSweepCom` 与 `checkDungeonChallengeTimes → goToChallengeBoss → NPC/reqChallenge → SceneData`；自定义挑战回调需核对实际接管的门禁。组队保持专用开战协议与队长权限。
- PlayData 从 GamePlayTimes 自动建立 PlayMo，Plays 主要扩展次数回调/红点；可复用现有 PlayId。`reduceType === 1` 时按 Monster.gamePlayTimesId 解析次数，不能固定用 SceneTypeFnFo.playId。
- 结算尽量转换 DungeonResultMo 后进入 executeWorkFlowByResultMo；保留协助 → 扫荡 → 成功 → 失败优先级、命令完成、下一层中断、退出和切场景回调。
- 根据需求接红点、助手/倍数、特权、复活/提醒、协助和玩法说明；不强制每个副本都增加这些分支。
- 交付前执行入口页专项检查、适当编译/校验及可用的客户端联调，更新 MyFeatures。清单仅放 MyFeatures/checklists，不提交仓库，除非用户要求提交。
