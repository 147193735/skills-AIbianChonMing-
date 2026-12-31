# 副本专项检查 D1–D10

项目根目录相对路径均为 cqone；先读 SKILL.md 定位目标玩法。本清单检查语义与调用链，不是用字符串命中直接判错的静态扫描器。

## 检查范围与核心只读边界

先看 Dungeon.md 的业务接口速查。检查接口选用、参数/单位、调用时序、数据源与业务 UI/配置接入即可；需要理解核心时只读跟链。地图生成/加载、AI/寻路、选敌/战斗、伤害/技能、场景实体/同步等主程核心不得主动改动（不局限 core 目录）。发现核心问题只报告；普通“检查并修改”不解除限制，需针对核心范围的明确授权或主程处理。

对面板/场内 Boss、实时/上轮/历史归属、搜刮/扫荡、显示屏蔽/提醒忽略、自动战斗/自动挑战分别核对，不把同名相近能力混用。采集走 CollectData，搜刮走 BossPlunderData，召集走 HelpType.CONVENE_BOSS；优先复用对应入口，不在业务侧重建核心动作。

## D1 标识、配置和注册（必查）

- 核对 FnId/Fns 的实际 Win 和动态 setWinMo 资源分支；FGUI 组件名不保证有同名 TS 类。
- 核对 SceneTypeId、SceneTypeCo、SceneCo.sceneType/id、sceneUid 和 GamePlayTimes/PlayId；数字按当前配置/常量，不臆造。
- 多 FnId 逐项核对配置用途、打开调用与 Fns/Wins 注册；排行等数据键不等于独立窗口入口。
- 检查占位 ID 是否写入 SceneTypeFnFo.insDic/insArr；验证配置缺失时不进入公共建塔、不影响其他副本初始化。
- 新场景类型在 `biz/dungeon/data/SceneTypeFnFoReg.ts` 注册。新 Data/协议/窗才分别核对 Modules/Protos/Wins/WinId，不要求重复注册已存在的 DungeonData/PlayData、公共组件或公共回包。
- 专用协议要按场景/实例分流；共享 BossData 的全部协议不是每个玩法的必需项。核对生成协议字段，不手改 netProto.ts/cfg 生成定义。

## D2 入口、条件与换场景（必查）

- 默认链为 `DungeonChallengeCom.onChallenge → doChallenge → DungeonData.checkDungeonChallengeTimes → goToChallengeBoss → NPC 或 reqChallenge → SceneData`。
- `challengeCallback` 会直接执行并 return，覆盖 doChallenge；跟到回调检查活态、进入 CD、条件、次数/倍数与功能/队伍/跨服资格。确认下层防护后再报遗漏，不要求重复加校验。
- 条件可由 DungeonEnterConSet 的 BaseCond 实现；新增条件同步类型/注册、判断、文案、跳转及变化刷新。禁止时间段与可进入时间不能反用；跨天、边界和秒/毫秒按 ServerTime/现有接口核对。
- 面板、快捷入口、助手、NPC、再次挑战/下一层都跟到实际请求。只修改 visible/灰态不是完整门禁，故意忽略条件需有业务依据。
- `goToChallengeBoss` 包含同场景分支和父场景 NPC 分支，后者当前不支持 enterCallback；不能把返回 true 当服务器进入成功。保留 SceneData/ChangeSceneProcess 的确认和可进出检查，实例参数不丢。

## D3 次数、扫荡与倍数（必查，无次数时注明）

- `DungeonDataUtil.getGameplayTimeId(sceneId, monsterId?)` 按 reduceType 取 Monster.gamePlayTimesId 或 SceneType.challengeGamePlayId；SceneTypeFnFo.playId 在按怪扣次时为 0。
- GamePlayTimes 自动建立 PlayMo；Plays 负责变化回调等扩展。无次数玩法不强制创建 PlayId；不同场景可共享次数，例如上古仙域复用 DEMON_REALM_BOSS。
- 验证 0/1/足够次数、倍数不足、可购/不可购、购买/存储上限、道具/货币不足、恢复/跨天与多 PlayId；确认 UI、场内、红点和实际请求使用同一来源，不自行重复扣数或发奖。
- 公共扫荡：DungeonSweepCom → checkDungeonChallengeTimes(isSweep) → checkCanSweep → reqGamePlayAction；核对 SceneType.isOneClickSweep、扫荡列表与请求 playId/sceneId。专用扫荡玩法跟自己的真实链，不能强套公共请求。
- 次数回包 `PlayData.onSCDungeonTimes` 更新 PlayMo 后发 PlayEvent.TIMES_CHANGE；跟到 updateTimesData 与注册回调，不能因没看到普通 change 就报未刷新。

## D4 结算与命令完成（必查）

- `DungeonData.executeWorkFlowByResultMo` 分流顺序：isHelp → isSweep → isWinStatus → fail。专用回包转换 ResultMo 后尽量复用入口。
- 成功：挂机状态 → 掉落 → 额外掉落 → 结果窗 → 吞噬 → 退出；失败：挂机状态 → 掉落 → 充值引导 → 结果窗 → 退出；协助：协助结果 → 退出；扫荡：结果窗。各命令有适用性判断，不要求强制执行所有效果。
- `DungeonShowResultViewCmd` 受 hideSuccessltemResultWnd、forceShowSucResult、forceShowResultWnd、skipShowResultView 控制；成功无奖不一定弹窗，必须按需求判断，不误报。
- `DungeonResultViewBase.hide` 最终调用 runInternalCmdAndClear；独立结果窗要保留完成/清理链。下一层使用中断语义，旧命令不能再退出新场景。
- 验证胜/负/无奖/协助/扫荡、连续结果、关闭两次和无弹窗继续；奖励展示与实际掉落不能重复入账。五行塔被强制转成功等旧特例，不能推广为新玩法约束。

## D5 退出、状态清理与重连（必查）

- `DungeonExitSceneCmd`：扫荡与 noExitWhenCloseResult 跳过退出；退出前比当前 sceneId 与 resultSceneId，检查 hasExitDungeonScene。后置动作经 operationMo 与场景切换完成执行，不在 UI 再补一套退出。
- 跟到 `DungeonData.onEnterScene/onExitScene/onSceneChangeComplete/onFirstEnterSceneComplete/onLogout`：跨场景旧结果的清理、同场景重连恢复、普通登出与重连保留各有语义，不能一律清空。
- 按配置缓存/账号/赛季/队伍/场景/实例作用域枚举 Data/Mo 状态：结果队列与内部回调、operationMo、倒计时、波次、伤害排行、活怪/归属、邀请/匹配等；核对 Timer、监听、挂起回调和 UI/红点失效。
- 验证结果晚到、同类型另一 sceneId、同图不同实例、切场景中退出、普通登出、重连；全量空/部分列表应清旧值，增量缺省不得误清。无法确认协议语义标未验证，不凭方法名断言。

## D6 爬塔 / 进度（按需）

- 结合玩法入口、注册和实际进度模型确认形态，不因名字“塔”强套。
- `DungeonWinFo.isTower()` 看 towerLineType，不等同于 isTowerScene。`ALL_LINE` 覆盖未通关、同层、跨层、末关及次数耗尽；跨层时 `getTargetMo()` 在下一层，`getSweepSceneCo()` 仍在上一层。核对 `DungeonWin.renderFloorItem` 的 `isCurFloorSweepRedDot` 跟随挑战层是否符合需求，勿默认它表示可扫荡层。
- 未通关/已通关、下一层条件不足、顶层无下一层、跳层上限、神兵塔等自定义层名/映射；跳层后关卡/次数和结果正确，旧流程被中断。

## D7 Boss / 多怪 / 父子地图（按需）

- 统一给公共组件 BossMonsterMo；协议转换留在 Data。检查活态、复活/CD、出生前后、归属/参与奖励与空全量同步，不在 Item 再维护第二套 Boss 真值。
- SceneTypeFnFoReg 的 parentSceneTypeId、小地图怪物来源和场景 ID 匹配；父场景→NPC→子场景、已在子场景、不同实例、返回父场景都验证。
- 按怪 PlayId、ReviveBossData、NoticeData、采集/特殊 NPC 根据需求接入；Boss 复活与玩家 ReviveData 是不同能力。

## D8 组队 / 协助（按需）

- 队长/成员、队伍/实例 ID、满员/离队/解散、邀请过期和匹配回包乱序；专用开战/继续/下一关协议与状态不被单人 reqChallenge 替换。
- 例如 `ExpeditionRaceData.reqFight` 检查 inTeam/isLeader 并将 teamId 按 Long 转换；修改时保持协议精度，不擅自转普通 number。
- 协助资格/次数、正常通关/协助奖励分开；继续/下一关/退出只在正确队伍/关卡生效。静态无法验证多人同步就列联调未验证。

## D9 限时 / 跨服（按需）

- 开启前/进行中/关闭后、跨天区间、赛季/服务器上下文变更；使用服务器时间，核对秒/毫秒与开放配置。
- 名次/伤害/归属包含正确跨服身份；过期邀请或旧服回包不污染新上下文，退出落点符合玩法约定。

## D10 场内 HUD 与联动（涉及即必查）

- D10-Dock：从场景判断追到实际创建、包名、package.xml、DockView.xml、gearDisplay、setCustomClass 和退场恢复，对照幻兽秘境或幽冥试炼。随 Dock 显隐的常规 HUD 优先复用；新增组件归 Dock 包、挂 DockView.xml，由场景控制器切换，TS 可留业务目录。无独立需求却放玩法包或由 DockView 另建 Win 手管 show/hide，列「必须改」。独立层级、生命周期或按需加载确有依据时列例外并检查释放；证据不足标未验证。不得仅凭类名或 DOCK 策略判定。

- UI 复用检查：按 Dungeon.md 组件速查查血条/头像/竞争者、搜刮/提醒、次数/倒计时、模型/奖励、小地图/采集/召集/结算等适用能力，确认实际 FGUI 资源绑定和公开接口；自动监听场景的组件不重复绑事件，不调用 private 刷新方法。
- SceneTypeFnFoReg 的 smallMap、showPlayTimePlayIds、层数、倒计时位置及结果窗口/文字；专用 DockView 注册、控制器页与进出场恢复，不覆盖其他玩法。
- 红点回调、助手/挑战倍数、PrivilegeSceneBtnConf、主动复活/提醒、玩家复活、协助、PlayRuleCloseZoomConf 按需求逐一标适用/不适用。
- FGUI 节点/控制器来自 XML；Win 屏幕适配继续执行 code-check 当前平台原有清单，CENTER/NONE 不能当缺陷。

## 报告与验证

逐项输出 D编号、结论、位置/调用链、建议/未验证场景。缺陷必须有实际证据；不适用有理由，不能无证据标通过。

公共模块改动按受影响行为选代表玩法回归：普通挑战、按怪次数/多 Boss、父子场景、爬塔、组队/协助、扫荡；只选受影响者。静态跟链、编译/检查与客户端/服务端联调分别列结果，不把文档核对当全玩法运行验收。
