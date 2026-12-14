### G. 过度封装（无意义间接层）

细则见 [code-standards](../../code-standards/SKILL.md) / [reference.md](../../code-standards/reference.md)「过度封装」。本 skill **只报告、默认不改**。

- [ ] 扫 `*Mo.ts` / `*Data.ts` 的 `get is/can/has…` 与无参 `is/can/has…()`：体若仅 `return this.xxx === CONST` / `!==` / `!this.xxx` / 透传另一同义 getter → 报「过度封装」，建议调用方直接比字段常量
- [ ] **不报**：组合多条件（如 `hasFruit &&` 时间到）、查表/遍历结果、需计算的展示值（剩余秒等）
- [ ] **不报**：公共基类契约（如 `CommonActMo.isCanGainState`）——除非本模块又包了一层同义别名
- [ ] 报告进「建议改」；纯透传且调用多处可进「必须改」

反例（应报）：`get canGainPrivilege() { return this.rechargeState === CAN_GAIN; }`、`get isEffectCdEnd() { return this.canGainEffect; }`
正例（保留）：`get canHarvest() { return this.hasFruit && this.isHarvestCdEnd; }`、`get coolDownLeftSec()`

### H. 无用 import / 无用代码（只报「建议删除」，审核后才删）

细则见 [reference.md](../reference.md)「无用 import / 无用代码」。

**硬性**：检查阶段对 H **一律不改文件**；条目写入报告 **「建议删除」**。用户审核同意后再执行删除（可整批或逐条）。

**建议删除（候选）** — 定义外全文零命中即报，**含预留/资源类**

- [ ] 未在本文件使用的 `import` / `import =`（含类型-only 未引用；side-effect-only 除外）
- [ ] 本文件未引用的 `private` 方法/字段/局部变量
- [ ] 全文零引用的模块 API / 明确不可达死分支（含 `open*Win`、`*MvRes*`、`*_TITLES`、`get*MvResId`、`get*Cos`、效果·果实预表访问器等）—— 预留类加注 **「预留/资源，审核慎删」**
- [ ] **有引用则不报**（已接线的预留不算无用）

**不进建议删除**

- [ ] `onSC*` / `req*`、Fns·Wins·Protos·RedDots·`setCustomClass` 注册目标
- [ ] 覆盖父类的空钩子（`onRule` 等）

- [ ] 候选须 codegraph/全文搜确认定义外零命中
- [ ] 报告每条写清：`path` + 符号名 + 为何判无用（预留类写上标签）
- [ ] 用户说「删建议删除」「同意删」或点名某条后，才删对应项，并记入「已清理」；预留类用户未点名时不要因「整批删」误删，应确认
