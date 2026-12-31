# cqone 代码规范 — 详细参考

来源快照：[upstream/代码规范.md](upstream/代码规范.md)（格式化见 [upstream/代码规范-idea设置.md](upstream/代码规范-idea设置.md)）。
本文件为 Agent 增量约定与常用摘要；与 upstream 冲突时以 **upstream + 本 skill 明确增量** 为准，**不以** `C:/myPro/doc` 为准。

---

## 对象数组类型与命名接口

- 业务对象数组的元素结构应提取为有语义的命名 `interface`，避免在变量、字段、参数或返回类型中内联 `{ ... }[]` / `Array<{ ... }>`；修复 lint 时不能只把前者换成后者。
- 优先复用已有且语义一致的类型；仅当前文件使用的接口留在本文件，不导出、不额外拆文件。跨文件复用时再放入合适的模块类型文件。接口及字段按注释规范说明职责。
- 简单元素类型（基础类型、类名、接口名）使用 `T[]`，如 `number[]`、`DailyCalendarTime[]`；联合、交叉等复杂元素类型按 `@typescript-eslint/array-type` 使用 `Array<T>`，如 `Array<A | B>`。
- 检查或修复这类问题时，扫描本次功能范围内的同类类型声明，并运行对应 lint 规则；不把普通对象字面量或已有合法的 `Mo[]` 当成缺陷，不借机扩大到全项目重构。

## 项目禁止修改范围（硬性）

以下路径相对于 **cqone 项目根目录**，仅可读取；禁止新增、修改、删除、重命名、移动或格式化，也不得通过脚本、生成器、构建或发布工具间接改动：

- `src/script/core/`（core）。
- `bin/`：只允许现有工具生成 `cfg.bin`、`bundle.js`（禁止手工编辑），以及以下旧包清理。FGUI 整包改名时，核实旧包不再被引用后，主动清理当前工作副本 bin/res/ui 下旧包专属的 <旧包名>.bin 和 <旧包名>_atlas*.png。逐文件核实归属及 SVN 状态，已跟踪且无改动的用 svn delete，已有删除不重复处理，有本地改动或归属不明时保留并报告。仅改组件名不删包。核对删除清单并提醒重新发布新包，不自动提交 SVN。
- `fgui/` 中除 `fgui/assets/` 以外的全部内容；`assets/` 仍须限于当前任务。
- `laya/`、`libs/`、`mini-game/`、`tool/` 的全部内容。
- 项目根目录下的文件（包括配置、工程文件及锁文件）。

执行工具前先确认输出范围；工具会改到上述禁止范围时不得运行。交付前检查差异，确认没有越界。发现必须修改禁止范围才能完成需求时，先向用户说明具体路径和原因，等待用户明确调整该范围；普通的实现、修复或重构请求不视为解除限制。


## 命名原则

- 全项目对同一事物用词统一（dungeon 不用 copy/fuben；rahi 不用 pet）
- 含义清楚前提下尽量短；不发明缩写
- 避免与语言/引擎关键字重名

### 约定简写

| 简写 | 全称 |
|------|------|
| i | index |
| cur / prev / next | current / previous / next |
| w / h | width / height |
| img / btn / txt / win | image / button / text / window |
| len / num / arr / str | length / number / array / string |
| fn | function |
| src / dst | source / destination |

---

## 类注释

```typescript
/**
 * 类说明
 * @author zhangyongkang
 * @since yyyy-MM-dd
 */
```

**`@author` 硬性规则**：固定写 `zhangyongkang`。不要参考同目录/同模块已有文件的 `@author`，也不要用类名、文件名或 git 用户名替代。

## 注释（方法 / 成员）

**精简优先**：默认单行 `/** 说明 */`；本类方法（含 private）都加；**父类覆盖方法不加**；**`v*` FGUI 元素默认不加**（仅人手写时保留，勿自动补）。

**时机**：不限于「刚建模块」。脚手架首版要写；之后在同一模块里**新加**的方法 / 字段 / getter 也要写。改旧文件时只给本次新增或改到的签名补注释，勿全文件补旧债。

### 禁止对话提示型注释

实现注意点、FGUI 坑、协作提醒 → **只写在对话**，不写进源码。已有则检查时只报告，用户明确要求修改才删除。

```typescript
// ❌ 禁止
/** FGUI 为 image，需手动 touchable */
vRuleBtn: GObject;
// 注意：基类也会绑 vClose，此处保证 touchable
this.vClose.touchable = true;

// ✅ 允许：职责语义 / 非显而易见业务原因
/** 抽奖动画会话号 */
private drawAnimToken: number = 0;
// 同 url 已播则跳过
```

```typescript
/** 变量说明 */
private goods: ShopGoodsMo[];

vRule: GButton;           // FGUI 元素 — 不加注释
vDrawOne: XiangongTreasureCom;

/** 今日剩余次数 */
get remainDrawTimes(): number { ... }

/** 领取达标奖励；cfgId=0 为一键领取 */
reqGainGoalReward(cfgId: number): void { ... }

/** 更新抽奖红点 */
private updateDrawRedDot(): void { ... }
```

`@param` / `@return` 仅规则复杂时使用；简单入参写进说明句（如上 `cfgId=0`），勿堆多行 JSDoc。

**不加注释的父类覆盖示例**：`ModuleData.init` / `onLogout`；`Win`/`UiComp` 的 `initUi` / `onAddedToStage` / `onRemovedFromStage` / `initData` / `onClose`；`ShowRuleBase.updateView` / `onPlayCompleted` 等。

## 语句块

```typescript
// 非显而易见的业务原因（禁止「注意/记得/需手动」类对话提示）
```

---

## 类成员书写顺序

1. 静态成员变量
2. 静态 get/初始化方法
3. 分区行 `//* ************************************************************************`
4. 实例成员变量
5. 分区行
6. 构造方法
7. 普通成员方法

**改已有文件时**：以该文件原有方法顺序为准，不要按上表或个人习惯重排既有成员。例如原文件是 `initUi` → `onAddedToStage` → `setWinMo`，扩展时继续保持该顺序，只改/加需要的内容，勿把 `setWinMo` 挪到 `initUi` 前面。

---

## 新建模块 Data/View 排版

**仅约束「成员书写顺序 / 分区」用于新建或脚手架生成**；改旧文件勿为排版整文件挪方法（除非用户明确要求重排）。
**注释不在此限**：排版「仅新建」≠ 注释「仅新建」——后续往模块里加方法 / 字段仍须按上文「注释」写 `/** */`。

**分区行**：默认区与区之间空行即可；方法多或跨职责时再加：

```typescript
//* ************************************************************************
//* 分区说明
//* ************************************************************************
```

### Data（`XxxData`）

| 顺序 | 分区 | 内容 |
|------|------|------|
| 1 | 静态 | `static readonly I` |
| 2 | 字段 | 全部 `/** */`；private 缓存 → public 状态；**不放** getter |
| 3 | 父类/生命周期 | `init` → `onLogout`（…）；覆盖方法不加注释 |
| 4 | 协议收包 | `onSC…` |
| 5 | 协议发包 | `req…` |
| 6 | 自定义对外接口 | `get*` / `is*` / **getter** / `open*` / `set*` / `cancel*` 等 |
| 7 | 私有实现 | `do*` / `send*` / `refresh*` 等内部逻辑 |
| 8 | 红点 | `update*RedDot`、触发红点的监听回调等 |

```typescript
export default class XxxData extends ModuleData {
    static readonly I = new XxxData();

    /** 奖池缓存 */
    private rewardCos: XxxCo[] = [];
    /** 今日已抽次数 */
    useTimes: number = 0;

    init(): void { ... }
    onLogout(isReconnect: boolean): void { ... }

    /** 同步面板 */
    onSCXxxInfo(po: SCXxxInfoPo): void { ... }

    /** 请求抽奖 */
    reqDraw(idx: number): void { ... }

    /** 今日剩余次数 */
    get remainDrawTimes(): number { ... }
    /** 大奖预览 */
    getBigShowCos(): XxxCo[] { ... }

    /** 抽奖内部实现 */
    private doDraw(cnt: number): void { ... }

    /** 更新抽奖红点 */
    private updateDrawRedDot(): void { ... }
}
```

### View（`Win` / `Pop` / `UiComp`）

| 顺序 | 分区 | 内容 |
|------|------|------|
| 1 | 字段 | `v*`（不加注释）→ 其它业务成员（加注释） |
| 2 | 构造 | `constructor`；有 `setWinMo` 则紧随其后 |
| 3 | 父类生命周期 | `initUi` → `onAddedToStage` → `onRemovedFromStage` → [`onClose`] → `initData` |
| 4 | 刷新 | `refresh*` |
| 5 | 自定义交互/业务 | `on*` / `play*` / `render*` 等 |
| 6 | 其它 | 私有辅助 |

```typescript
export default class XxxWin extends Win {
    vRule: GButton;
    vCount: GTextField;
    /** 列表数据 */
    moArr: XxxMo[];

    constructor() {
        super("Xxx", "XxxWin");
    }

    initUi(): void { ... }
    onAddedToStage(): void { ... }
    onRemovedFromStage(): void { ... }
    initData(): void { ... }

    /** 全量刷新 */
    private refreshAll(): void { ... }
    /** 刷新次数 */
    private refreshCount(): void { ... }

    /** 打开玩法说明 */
    private onRule(): void { ... }
}
```

---

## 职责边界（自己的事自己做）

封装实践：对象自己的状态、展示与副作用由自己管理；父级只编排、只调公开接口。

Item、Com、Cell、Mo 都是对象。要显示什么文案，用基本数据在内部接口生成。外部只传 Mo、id、数量、列表下标，不传拼好的字符串。

```typescript
cell.setData(logMo, idx);

setData(mo: XxxLogMo, idx: number): void {
    this.vLogTxt.text = mo?.getTxt() || "";
}
```

禁止 Win/Pop 先拼文案再 `setData(text)`，或直接写子组件文本。对象自己拿不到的下标可以传入；颜色、倒计时、数量格式在持有数据的对象内部做。

### 秒刷 / 倒计时归属

依赖 `ServerTimeEvent.SECONDS_CHANGE` 的倒计时、CD、可领态切换，由**持有该 UI 的对象自己听秒并刷新**；Win/Pop 不得在 `refreshServerTime` 里代刷子 Com/Item 的倒计时或交互。

| 角色 | 该做 | 不该做 |
|------|------|--------|
| 子 `Com` / `Item`（如 Buff、果实格） | `onAddedToStage` 自听 `SECONDS_CHANGE`，刷本组件 CD / 可领交互；离台由 `listenMgr.offAll` | 指望 Win 每秒调 `refresh` / `refreshInteract` |
| `Win` / `Pop` | 只刷本界面上的字段（如冷却气泡、状态文案）；以及本层才有的逻辑（如冷却结束重算阶段） | `refreshServerTime` 里遍历子组件代跑倒计时 |

正例：`ActNationalDayBlessingTreeBuffAndLogCom` / `FruitItemCom` 自听秒；Win 的 `refreshServerTime` 只管 `vCoolDownTxt`、`vFruitItemStateTxt`、阶段切换。

| 角色 | 该做 | 不该做 |
|------|------|--------|
| `Item` / `Com` / 子组件 | 用 Mo 等基本数据自己生成文案；本对象 Tween、Mv `clear`；`onRemovedFromStage` 还原自身；自管秒刷倒计时 | 收外部拼好的字符串；指望 Win 代清本对象缓动或代刷倒计时 |
| `Win` / `Pop` | 传入基本数据、编排流程（何时 fly / 播特效 / 发协议）；秒刷只处理本界面字段 | `setData(text)`、直接改子组件文案、`Tween.clearAll(子节点)`、代子组件跑秒刷 |
| `Data` / `Mo` | 协议、状态，以及由这些数据推出的展示文案（如 `getTxt()`）；动画结束由 View 回调再发包 | 把展示串丢给 View 再由 View 回传；用固定 Timer 代替真动画时长 |

反例：关界面后格子位置错乱——父级 `setXY` 但子组件缓动未停，或完成回调在中断后仍跑。
正例：`XiangongTreasureRewardItem.resetFly` / `onRemovedFromStage` 自清；Win 只调 `flyTo`/`hideAfterFly`/`resetFly`。

---

## 界面类生命周期（详）

```
创建 → constructor → setWinMo → 加载资源 → initUi
show（首次）→ onAddedToStage → initData
show（再次，未关闭）→ initData only
hide → onRemovedFromStage
```

- `constructor` / `initUi` 只执行一次
- `initData` 每次 show 都执行
- `onAddedToStage` 仅在首次加到舞台时执行

### refresh 粒度

- 数据少或同时变化：一个 `refreshData`
- 数据多、变化频率不同：多个 `refreshXxx`

## 复用列表（`setVirtual`）

可滚动 `GList` 默认复用：`initUi` 里 `setVirtual()`，循环列表用 `setVirtualAndLoop()`，且必须在设置 `numItems` 之前。

```typescript
initUi(): void {
    super.initUi();
    this.vLogList.setVirtual();
    this.vLogList.itemRenderer = Callback.get(this, this.renderLogItem);
}
```

例外只有两类：列表不可滚动（没有 `ScrollPane`，`setVirtual` 会抛错）；或者业务必须用 `numChildren` / `getChildAt` 扫**全部**数据项。复用后 `numChildren` 只等于当前可见项。

---

## Data 层协议

| 方向 | 命名 |
|------|------|
| 收包 | `onSCSynPosition`（on + 协议类名去 Po） |
| 发包 | `reqEnterScene`（req 开头，语义清晰即可） |

注册：`Protos.ts` 中 `NetMsgHandler.reg(...)`。

---

## Data 变更事件（EventDispatcher）

`ModuleData`、`*Fo`（如 `GrowSysFo`）继承 `EventDispatcher`。

### 默认原则（优先遵守）

简单功能（数据变了 → 界面整页/整块刷新）**不要新建 `XxxEvent`**：

| 做法 | 说明 |
|------|------|
| ✅ `this.eventChangeLater()` | Data 侧派发，延迟 + 去重 → `EventType.change` |
| ✅ 视图 `listenMgr.on(XxxData.I, EventType.change, …)` | 跨模块同样听 `EventType.change` |
| ❌ 仅为全量刷新新建 `XxxEvent.DATA_CHANGE` 等 | 无额外语义，多余一层转发 |
| ❌ 自造带参 `NOTIFY_*` | 对齐商店规范，见下 |

仅在以下情况才加自定义事件：需要区分刷新粒度、必须带参、或与红点等通道分离（性能优化）等。

### 派发

```typescript
// 状态变更后（延迟 + 去重）
this.eventChangeLater();  // → EventType.change
```

参考：`GrowSysFo.onDataChange`、`ActShopData.reqSetCheck`、`DailyCalendarData`。

### 监听

```typescript
// 模块单例 — 养成、活动商店、活动周历等
GrowData.I.on(EventType.change, this, this.updateAllShop);
this.listenMgr.on(ActShopData.I, EventType.change, this, this.refreshActContentData);
this.listenMgr.on(DailyCalendarData.I, EventType.change, this, this.refresh);
```

视图刷新时**从 Mo 读状态**，不依赖事件参数。

### 养成等级（buyLimit 类型 6、`EnableConditionTypeId.GROW_PAGE_LV`）

| 做法 | 说明 |
|------|------|
| ✅ `GrowData.I` + `EventType.change` | 覆盖登录、推送、升级等所有 `onDataChange` 路径 |
| ❌ `for (fo of GrowSysFo.instances) fo.on(GrowSysEvent.upOk)` | UI 事件；仅升级成功；时序在 `updateMyData` 前 |

先例：`HangUpData`、`BagData`、`DungeonData`、`AlienBossFirstKillData`。

### 商店勾选提醒

对齐 `ActShopData` + `ActTreasureTroveShopWin`：`eventChangeLater` + `EventType.change`。
勿用 `ShopEvent.NOTIFY_SINGLE_CHANGE` / `NOTIFY_ALL_CHANGE` 等带参自定义事件。

---

## 红点（硬性：一律 RedDotTask）

**以后所有 Data 层红点刷新必须走 `RedDotTask` / `RedDotTaskList`**，禁止用 `Timer.frameOnce` / `Timer.once` 做 Data 红点延迟。

`eventChangeLater` + 背包/养成等监听会让刷新变频繁；**红点重算成本高于 `RedDotMo.setVisible` 短路**（值未变仍会先算一遍）。`RedDotTask` 靠队列去重，同一帧多次触发只算一次。

### 标准写法（对齐 `XiangongTreasureData` / `PillData`）

```typescript
private readonly drawRedDotTask = new RedDotTask("XiangongTreasureDraw", () => this.updateDrawRedDot());
private readonly goalRedDotTask = new RedDotTask("XiangongTreasureGoal", () => this.updateGoalRedDot());

init(): void {
    // 读表、建 Mo、注册监听 —— 不要在此 updateRedDotsLater（init 早于功能协议推送）
    BagData.I.on(BagEvent.ALL_ITEM_UPDATE, this, this.updateDrawRedDotsLater);
}

onSCXxxInfo(po: ...): void {
    // ... 更新后端态
    this.eventChangeLater();   // 界面
    this.updateRedDotsLater(); // 红点（数据就绪后再算）
}

/** 背包变化：只刷抽奖红点 */
private updateDrawRedDotsLater(): void {
    this.drawRedDotTask.runLater();
}

/** 协议/全量：刷抽奖 + 达标 */
private updateRedDotsLater(): void {
    this.drawRedDotTask.runLater();
    this.goalRedDotTask.runLater();
}
```

### init 与协议时序（勿在 init 刷后端态红点）

```
onPreloadBaseOk → modulesInitFn → 各 ModuleData.init()   // 仅本地配置/监听
…登录角色…
tryStartGame → resumeReceive → 功能 SC 推送 / afterLoginReqs
onSC… → updateRedDotsLater()                             // 此处才算红点
```

`init` 时后端次数/已领状态/背包等多为默认值；立刻算红点无意义，且可能误亮（如免费次数默认 `useTimes===0`）。

### 典型性能陷阱（`ShopMo.updateRedDot`）

```typescript
// 每条商品 isBuyRedDot：canShow + passBuyLimit + isItemEnough
const hasBuyRedDot = this.goods.some(good => good.isBuyRedDot);
```

`BagEvent.ALL_ITEM_UPDATE` → `updateAllRedDot` → 多商店 × 全量 goods × 重 getter。

### 规范

1. **必须**：`RedDotTask` / `RedDotTaskList`（`src/script/biz/fn/data/RedDotTask.ts`）
2. **禁止**：Data 内 `Timer.frameOnce(5, this, this.updateXxxRedDot)` 等
3. **禁止**：`init()` 内立刻调用依赖后端态的 `updateRedDotsLater`（等 `onSC…` / 背包等就绪）
4. **双通道**：`eventChangeLater()` 给界面；`task.runLater()` 给红点
5. **分任务**：变更源只触发受影响的红点任务
6. **少算**：Mo 缓存红点状态；聚合用 `shownGoods` / `dict.values`；单条变更只刷新受影响商店/Fn
7. **getter 轻量化**：`isXxxRedDot` 避免条件链+背包查询，或仅读缓存

### RedDots.ts：`createChildOfFn` / `addChild`（防页签串红点）

`RedDotMo.addChild` 会让**子亮则父亮**。挂错层级 = 兄弟页签红点互相污染。

**注册前先判定：**

1. GOAL / 子页是**同一功能下的逻辑子红点**，还是**独立 Fn 的页签**？
2. 入口汇总是否已有 Function 父子（如 `ENTRY=…00`，子页 `…01/…02`）？有则**不要**再把兄弟页签互相 `addChild`。

| 场景 | 写法 |
|------|------|
| 同 Fn 多子红点（仙宫抽奖+达标） | `DRAW/GOAL = createChildOfFn(同一 TREASURE Fn)` |
| 兄弟页签独立 Fn（至尊主玩法+累抽） | `DRAW = createChildOfFn(主Fn)`；`GOAL = createChildOfFn(累抽Fn)`；**不要** `getByFn(主).addChild(getByFn(累抽))` |
| 入口要亮 | Function 表父子 / `ENTRY` 汇总即可 |

**错误类比（踩坑记录）**：照抄仙宫时未发现仙宫 GOAL **不是**独立页签 Fn；至尊累抽是独立 `…02` 页签，却 `ZHIZUN_TREASURE.addChild(ZHIZUN_TREASURE_GOAL)` → 累抽有红点时主玩法页签也亮。

**改 Fn 分层后必做**：重审 `RedDots.ts` 全部相关 `createChildOfFn` / `addChild`，与当前 Fn 树对齐。

### 参考

| 模块 | 模式 |
|------|------|
| `XiangongTreasureData` | 双 `RedDotTask`；背包只刷 draw；协议刷 draw+goal；GOAL 与 DRAW **同 Fn** 子红点 |
| `ZhizunTreasureData` | 双 `RedDotTask`；GOAL 为**独立页签 Fn**，勿挂到主玩法 Fn |
| `PillData` / `GodOriginData` / `ItemCraftData` | 单 task：`onDataChange` → change + `updateRedDotsLater` |
| `GrowPageFo` | `RedDotTaskList` 按页 |
| `EquipPageFo` | 多子任务列表 |

---

## Long 类型

| 含义 | 业务类型 | 转换 |
|------|----------|------|
| id | string | `id?.toString()` / `Long.fromString(id)` |
| 可计算数值 | number | `Long.toNumberOrZero(value)` / `Long.fromNumber(value)` |

---

## IDEA 设置摘要

- Code Style：导入 `idea-code-style.xml`，scheme **tuoqi**
- Inspections：导入 `idea-inspections.xml`
- ESLint：Automatic ESLint Configuration，规则见项目 `.eslintrc.json`
- 新建 TS 文件头：File Templates → TypeScript File / CQ File Header

CQ 模板路径（用户本机）：

`%APPDATA%/JetBrains/IntelliJIdea2025.1/fileTemplates/`

含：`CQ Module Win.ts`、`CQ Module Data.ts`、`includes/CQ File Header.ts` 等。

---

## cqone 项目结构速查

```
src/script/
  core/                → 引擎/框架级；禁止游戏领域知识（fnId 等）
  biz/common/data/     → 业务数据通用工具（CommonDataUtil）
  biz/common/view/     → 业务视图通用工具（CommonViewUtil）
  biz/{module}/data/   → XxxData, XxxMo, XxxEvent, XxxConst
  biz/{module}/view/   → XxxWin, XxxPop, XxxItem
  conf/view/Fns.ts     → FnMo.reg 功能页
  conf/view/Wins.ts    → 弹窗注册
  conf/data/FnId.ts    → 功能 id
  cfg/cfg.ts           → Co（生成）
  proto/netProto.ts    → Po（生成）
fgui/assets/{Pkg}/     → FGUI 组件 xml
tool/csv/              → 策划表
tool/protofile/        → proto 源
```

`core` 与具体游戏无关。跨模块通用方法：数据层放 `biz/common/data`，视图层放 `biz/common/view`。禁止往 `UiUtil` 塞 `fnId` 等业务语义（反例：`selectControllerByFnId` 已迁 `CommonViewUtil`）。

---

## 超设计尺寸列表：外包 Com + `UiUtil.setVFields`（不新建类）

当列表/区域可能**超出设计宽高**，直接挂在 Win 根下会干扰父级适配时：在 FGUI 里拆成独立组件（如 `RewardCom`、`CardListCom`），**不要**为此新建 TS 类。

写法（参考 `DemonMountainWin`、`ActSummerRebateWin`、`ShopGoodAlienLandItem`）：

```typescript
// Win 上声明最终要用的 v*（列表等）；外包 Com 与内层可同名，setVFields 后同名字段会被覆盖为列表
UiUtil.setVFields(this.vRewards, this);
UiUtil.setVFields(this.vCardList, this);
```

要点：
- `UiUtil.setVFields(gComp, uiComp)`：把 `gComp` 里名字以 `v` 开头的子节点/控制器赋给 `uiComp`（默认 `gComp` 自身）
- 外包 Com 与内层列表可同名：`setVFields` 后同名字段会被列表覆盖，无需临时变量 / `as`
- 外包与内层不同名更清晰（如 `vRewardCom` + `vRewards`）
- **抬红点等到 Win**：子 Com 内勿泛用 `vRedDot`（多次 `setVFields` 同名覆盖）；用 `vPassRewardRedDot` 等业务名（见 fgui-ui-elements「抬字段到 Win」）
- **禁止**仅为这层壳去 `setCustomClass` / 新建 `XxxCom.ts`

---

## setCustomClass 与 BasicViews（防重复注册）

### 关键注册名须显式书写

不同 FGUI 包、组件或功能分支的 `setUiResName`、`setCustomClass`、Fn 注册等关键注册名必须在对应分支中显式写出完整名称。分支可正常使用 `if` / `else if` / `else`；禁止通过字符串拼接、动态前缀或通用映射生成注册名，避免包名与组件名错配且降低代码可读性。

启动：`BasicViews.init()` 在登录前执行，对 **Common 包公共组件** 做全局 `fgui.UIObjectFactory.setExtension`。

### 原因（为何不该在 Win/Pop 再注册）

| 误区 | 实际 |
|------|------|
| 照抄旧模块构造函数里的 `setCustomClass("Btn_a_r", RedDotBtn)` | 多数是历史冗余；`BasicViews` 已注册 |
| 字段类型写了 `RedDotBtn` → 以为必须本窗 `setCustomClass` | **类型声明** 与 **FGUI 扩展注册** 是两回事：类型只影响 TS；运行时类由 `setCustomClass`/BasicViews 决定 |
| 参考 `ShadowTreasureWin` 的 `Btn_draw` | `Btn_draw` 是业务包内组件名，**不在** BasicViews；`Btn_a_r`/`Btn_a_y` **在** |

### 规则

1. **写 Win/Pop 构造函数前**：先查 `conf/view/BasicViews.ts` 是否已有同名组件。
2. **本窗只 `setCustomClass` 本包业务组件**（如 `XiangongTreasureCom`、`BtnReward`、`XxxGoalItem`）。
3. **已全局注册的不要再写**（常见）：`Btn_a_r` / `Btn_a_y` / `Btn_a_g` / `Btn_small` / `CostCom` / `ItemCell` / `RelateFnBtn` / 各类 `Btn_tab*` 等（以 BasicViews 源码为准）。
4. 字段仍可声明为 `vOk: RedDotBtn`，**只 import 类型用，不 setCustomClass**。

### 反例 → 正例

```typescript
// ❌ 重复：BasicViews 已注册 Btn_a_r / Btn_a_y
constructor() {
    super("Xxx", "XxxPop", WinShowStrategy.POP);
    this.setCustomClass("Btn_a_r", RedDotBtn);
    this.setCustomClass("Btn_a_y", RedDotBtn);
}

// ✅ 只注册本包组件；公共按钮依赖 BasicViews
constructor() {
    super("Xxx", "XxxPop", WinShowStrategy.POP);
    this.setCustomClass("XxxGoalItem", XxxGoalItem);
}
```

先例教训：`xiangongTreasure` 初版在 Win/GoalPop/BuyItemPop 重复注册 `Btn_a_r`/`Btn_a_y`（2026-07）。

---

## 常见违规示例

| 违规 | 正确 |
|------|------|
| `isNotifyRedDot()` 当属性用漏写 `()` | 改为 `get isNotifyRedDot()` |
| `protected refreshGoods()` 丢父类参数 | `refreshGoods(updateShop?: ShopMo)` |
| Win 构造函数再 `setCustomClass("Btn_a_r", RedDotBtn)` | 删掉；依赖 `BasicViews`；只注册本包组件 |
| 新类无 `@author` / `@since` | 补全文件头 |
| `ShopDifferentWordWin` 与 FGUI `ShopAlienLandWin` 不一致 | 类名、xml、setCustomClass 对齐 |
| 重复 `import ShopConst` | 合并 import |
| 活动商店配 `Shop.csv` | 活动用 `ActivityShop.csv`，功能商店用 `Shop.csv` |
| `GrowSysFo.instances` 循环听 `upOk` | 改 `GrowData.I.on(EventType.change, ...)` |
| 勾选变更 `event(ShopEvent.NOTIFY_*)` | 改 `eventChangeLater()` + 视图听 `EventType.change` |
| change 回调里同步 `updateAllRedDot` / `goods.some(isBuyRedDot)` | 改 `RedDotTask.runLater()`；缓存或缩小扫描范围 |
| Data 用 `Timer.frameOnce` 刷红点 | 改 `RedDotTask` / `update*RedDotsLater` |
| `init()` 里立刻 `updateRedDotsLater`（依赖 SC/背包） | 挪到 `onSC…` / 数据变更回调 |
| 兄弟页签 Fn 互相 `addChild`（如主玩法挂累抽 GOAL） | 各自 `createChildOfFn(自己的Fn)`；入口靠 Function/`ENTRY`；改 Fn 后重审 `RedDots` |
| `UiUtil.selectControllerByFnId`（core 带 `fnId`） | 迁到 `CommonViewUtil`；`core` 禁止游戏领域知识 |

## 富文本颜色统一工具（硬性）

- TypeScript 中设置富文本颜色必须调用统一工具 `Ubb.color(Colors.GREEN, text)`；颜色必须复用 `Colors` 的对应常量，禁止手写 `[color=...]...[/color]` 标签或重复硬编码已有颜色值。
- 按达标/未达标状态着色时，复用 `CommonDataUtil.setColor(content, isPass)`；固定颜色使用 `Ubb.color`，不为固定颜色伪造达标条件。
- 只对需要着色的片段调用工具，保留文案其余部分的默认颜色。例如“已累计1次”，仅对数字调用 `Ubb.color(Colors.GREEN, String(times))`，再与前后的普通文案拼接。
- 确需新增颜色且 `Colors` 尚无对应常量时，先遵循项目的修改范围约束处理，不在业务代码中散落颜色字面量。
- 编写、修改及代码检查均须核对本项；手写颜色标签或重复硬编码已有颜色应报告为统一工具复用问题。

## RelateFnMo 主界面入口图标（硬性）

- 注册或检查 `RelateFnMo` 时，必须先读取目标 Function 行，结合 `zjmArea`（主界面区域）、`belongToFid` / `foldFid`（入口归属/收纳）、`icon` / `iconHasSeason`（图标配置）和实际入口用途判断，不能只照抄相邻注册或因为 FGUI 已配置图标就选 `LIT_NONE`。
- 确认为主界面入口的功能，必须显式 `.setLoadIconType(RelateFnMo.LIT_ACT)`，通过 `FnMo.actBtnUrl` 统一读取 Function 图标；即使同一功能也出现在其他界面的关联按钮中，仍遵循该规则。
- `LIT_NONE` 仅用于确认由 FGUI 提供固定图标、无需加载功能入口图标的场景；不能用它绕过主界面入口缺失或占位的 Function 图标配置。
- Function 入口字段为空、`icon` 为占位值或配置与需求不一致时，先向用户确认入口意图和配置归属；不得擅自修改配表或猜测为主界面入口。
- 代码检查必须同时核对 Function 字段、`RelateFns` 注册及 `RelateFnMo.getIconUrl` 的取图链，报告实际配置依据。

## Data / Mo 职责与多实例扩展（硬性）

- 以业务对象的身份和职责划分 Data / Mo，不能因当前文档、协议或界面只涉及一条数据，就把本应属于单个业务对象的状态全部平铺到 Data 单例。例如大陆功能开启，即使当前只推送一个大陆，也应由 FunctionOpenMo 承载该大陆的数据。
- Mo 管理单个业务对象的标识、配置、状态及派生判断；Data 管理协议收发、Mo 的创建与查找、当前对象或集合、模块事件及红点调度。对象自身的更新与清理归 Mo，Data 负责按生命周期编排。
- 设计时必须考虑后续同类对象并存：各 Mo 的状态应相互独立，可由 Data 按业务 ID 管理；“当前显示哪一个”与“保存哪些对象”分开，不能将单对象协议误认为业务永远只有一个实例。当前是否建立集合、如何增删或选中，仍依据实际协议和需求；不虚构多对象协议、额外入口或未要求的展示规则。
- 基础业务状态允许直接定义 public 字段；需要禁止重新赋值时可用 readonly。仅内部缓存、实现细节或确需维护不变量的状态使用 private，不为所有字段机械添加 private。getter 用于派生计算、转换或实际约束，禁止只返回同义私有字段的无意义透传，如 freeReward → reward、received → isReceived；应直接使用语义明确的字段名。
- 代码检查必须检查 Data / Mo 职责、单实例假设和无意义 getter；不能只因当前只有一条数据或编译、lint 通过，就认定设计符合规范。

## FGUI 字段声明与编辑器诊断（硬性）

- FGUI 的 v* 字段由框架在运行时绑定，声明沿用项目写法，如 `vItemCell: ItemCell;`，不机械添加确定赋值断言 `!`。普通业务字段也不能仅为消除初始化诊断批量添加 `!`。
- 编辑器报告“属性没有初始化表达式，且未在构造函数中明确赋值”等诊断时，先核对项目实际 tsconfig、使用的 TypeScript 版本及项目编译命令，确认是否与编辑器配置一致。项目编译通过时，不把编辑器采用的额外严格规则当作项目要求，不通过添加断言、伪造默认值或修改工程配置来强行消除诊断。
- `!` 仅关闭编译器检查，不提供运行时赋值或空值保护。只有项目配置确有要求、运行时赋值链已确认且符合项目约定时，才针对具体字段使用；确有运行时未初始化问题应修正赋值或生命周期逻辑。无法消除的编辑器与项目诊断差异应在报告中如实说明。
- 代码检查须核对新增断言是否必要；禁止因追求“编辑器零诊断”改动已经通过项目检查、符合既有写法的字段声明。
