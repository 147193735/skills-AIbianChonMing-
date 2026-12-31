---
name: acts-module
description: cqone 活动开发与检查。涉及 acts、ActWin、CommonAct、活动选型、脚手架或活动注册时使用。
---

# cqone 活动模块（acts）

- 系列活动首版按 Act + 统一主题词 + 协议去掉开头 Act 后的完整关键词核对，优先于普通同名规则。仅 acts 目录可省略 Act。国庆系列统一用 NationalDay，ActBlessingTree.proto 对应 acts/nationalDayBlessingTree 和 ActNationalDayBlessingTree。主题词只加一次，其他系列先确认并登记主题词。后续复用主题包仍按原规则豁免，ActAct 始终必须改。
活动前缀 Act 只写一次。检查代码目录、类名、FGUI 包名、组件名和绑定引用，ActAct 等重复前缀属于复制错误，必须列入「必须改」并给出正确名称和定位。此项独立于协议接入状态及主题复用豁免，所有主题均查。按完整词识别，避免误报 ActActivity。

活动玩法写在 `src/script/acts/<module>/`；公共壳在 `src/script/biz/act/`。
**新建或大改活动前必须先完成本 skill 选型**；再跑 [laya-module-scaffold](../laya-module-scaffold/SKILL.md)；写代码遵守 [code-standards](../code-standards/SKILL.md)；有 FGUI 包时先 [fgui-ui-elements](../fgui-ui-elements/SKILL.md)；交付后 [my-features](../my-features/SKILL.md)。

**文件头 `@author`**：固定 `zhangyongkang`。

---

## 何时使用

| 场景 | 做法 |
|------|------|
| 新建 acts 模块 | 先选型（选型差异表）→ scaffold `--acts` → 改 Data 基类 → conf → 本 skill 检查 |
| 改现有活动 / 加 GroupMo / Win | 对照心智模型与交付检查；勿盲目套 X |
| 只理解注册流程 | [ARCHITECTURE.md](../laya-module-scaffold/ARCHITECTURE.md) + 本 skill「分层心智」 |

---

## Agent 必做顺序

1. **读本 skill**（选型 + 检查清单）。
2. **向用户确认差异**（未确认不得写业务骨架）：
   - 玩法族：达标领奖 / 抽奖转盘 / 礼包商店 / 排行 / 其它
   - Data 模板：`CommonAct*X`（默认）/ `CommonAct*`（用户明确抄老）/ `ModuleData`（形态不符）
   - 是否双组（玩法组 + Goal 组）
   - 参考模块路径（见选型差异表）
3. 再跑脚手架（若需要）：`--acts`；生成后 **把 Data/Mo/GroupMo 改成选定基类**（脚手架默认 Data 仍是普通骨架，不自动生成 CommonAct*X）。
4. 补 `FnId`、`Protos`、`RedDots`、`Wins`（见 MyFeatures/checklists 脚手架清单，勿写入工程）。
5. 交付前：code-standards 全局清单 + **本 skill 活动专属检查** + MyFeatures。

---

[新建、大改或重新选型前必读差异表和参考模块](references/selection.md)

## 分层心智（短）

```
biz/act/     活动壳：开闭、展示期、倒计时、通用领奖/奖励展示、ActWin
acts/xxx/    玩法：协议、配置组、红点细则、界面编排
```

| 概念 | 含义 |
|------|------|
| `ActFn` / `actFnId` | 入口功能，与 FnId 对应；展示中的活动挂在 `actFn.actMo` |
| `ActMo` / `activityId` | 一期活动实例 |
| `CommonAct*` | 旧模板：按 `actFnId` 管配置行；一个 Fn 同时一个活动 |
| `CommonAct*X` | 新模板：按 `activityId`；组合代替厚泛型 |
| `ActWin` | 绑 `ActFn`，听 DATA_CHANGE / 倒计时 / 奖励展示；子类覆写内容请求与刷新 |

抽基类抽的是 **壳 + 配置行范式**，不是玩法都一样。玩法差异写在各自 `*Data` / `*GroupMo` / `reqXxx`。

---

[生成骨架、配置 conf 时必读](references/scaffold.md)

[活动实现交付及活动审查必读专项检查，逐项核对](references/delivery.md)

## 协议接入归属

- 接入协议前先阅读对应 `tool/protofile/*.proto`，按协议所属领域确定主接收 Data。
- `Protos.ts` 只负责把协议路由到所属领域 Data；活动需要其他领域数据时，通过领域 Data 的公开字段、事件或 getter 使用。
- 不因“活动使用该协议”就把协议直接接入活动 Data。例：充值协议中的每日充值数据应由 `RechargeData` 接收，活动 Data 订阅充值数据变化。

## 规范联动

- 写/改任何 `.ts`：先 [code-standards](../code-standards/SKILL.md)。
- 触及 Laya / FGUI 引擎行为：[laya-fgui-engine-source](../laya-fgui-engine-source/SKILL.md)。
- 注册架构细节：[ARCHITECTURE.md](../laya-module-scaffold/ARCHITECTURE.md)。

---

## 反例（避免）

- 未选型就按旧 `CommonActData` 或硬套 X。
- Win 继承普通 `Win` 却当活动入口（丢倒计时 / ActFn 监听）。
- 在 Win 里直接刷协议状态，不经过 Data / GroupMo。
- Goal 与抽奖奖励共用同一 `getRewardShowMo` param。
- 把排行/公告硬塞进 CommonAct* 模板。
