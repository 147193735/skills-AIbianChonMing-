## 新建 TypeScript 文件

优先用 IDEA **CQ Module …** 模板（`CQ File Header`）：

```typescript
/**
 * 类说明
 * @author zhangyongkang
 * @since ${YEAR}-${MONTH}-${DAY}
 */
```

- **`@author` 固定为 `zhangyongkang`**（与 IDEA `CQ File Header` 模板一致）
- **禁止**从相邻文件、git 提交者、类名/文件名推断或复制 `@author`（常见误写：`caijinhui`、`yangzhenjie` 等原文件作者）
- 用户未另行指定时，新建/脚手架生成的 `.ts` 一律写 `@author zhangyongkang`
- `import` 写在类注释**上方**
- 成员与方法注释见下方「注释规范」

---

## 注释规范

**原则**：精简、有用；不写废话；优先单行 `/** 说明 */`。

**适用范围（硬性）**：
- **新建**模块/文件：本类方法、字段按表执行
- **后续增量**：在已有类中**新加**的方法 / 字段 / getter，**同样必须**加注释（含 private），与是否「刚建模块」无关
- **改旧代码**：只要求本次新增/你改到的签名带注释；**不要**为通过自检而去给整文件未改动的旧方法补注释

### 禁止「对话提示型」注释（硬性）

写代码时发现的**实现注意点 / 坑 / FGUI 特殊处理 / 给协作者的提醒**，必须写在**对话回复**里告知用户，**禁止**落成 `//` 或 `/** */` 留在源码。

| 允许（注释「是什么 / 业务原因」） | 禁止（应改对话说） |
|------|------|
| `/** 抽奖动画会话号 */` | `/** FGUI 为 image，需手动 touchable */` |
| `/** 请求抽奖 */` | `// 注意：基类也会绑 vClose，此处保证 touchable` |
| `// 同 url 已播则跳过`（方法体内非显而易见原因） | `// 记得 / 勿忘 / 坑：…`、流程提醒、Agent 备忘 |

判定：注释主要在**提醒读者怎么操作/别踩坑**，而不是说明字段或方法**职责** → 写在对话中，源码不新增。
已入库的提示型注释只报告，明确要求修改才删除并复述有价值的提示。
过度封装：写改时按本 skill「过度封装」禁写；「检查代码」时由 code-check 清单 G **顺带报告**（默认不改）。
无用 import 和死代码依 code-check 清单 H 审核，未审核不得删除。


| 对象 | 要求 |
|------|------|
| 类 | 类头三件套：说明 + `@author` + `@since` |
| 成员变量 / 静态常量 | 单行 `/** 说明 */`（职责语义；禁对话提示型） |
| **`v*` FGUI 元素** | **默认不加**注释；仅人手主动写时保留，Agent **勿自动补**；**禁止**在 `v*` 上写 FGUI 操作提示 |
| **本类方法**（含 private、getter） | 均加精简方法注释（新建 + 后续新增皆然） |
| **父类覆盖方法** | **不加**注释（如 `init`/`onLogout`、`initUi`/`onAddedToStage`/`initData`/`onClose` 等） |
| `@param` / `@return` | 默认不用；仅规则复杂时再写；简单参数写进说明句即可 |
| 方法体内 | 仅非显而易见处用 `// 原因`；禁「注意/记得/需手动」类提示 |

```typescript
/** 今日剩余次数 */
get remainDrawTimes(): number { ... }

/** 请求抽奖；drawCb 为恭喜获得内再抽时关闭弹窗 */
reqDraw(idx: number, drawCb?: Callback): void { ... }

/** 道具不足：有商店入口则弹商店，否则提示不足 */
private openBuyWhenItemNotEnough(cost: number[]): void { ... }

// 父类覆盖 — 不加方法注释
init(): void { ... }
onLogout(isReconnect: boolean): void { ... }
```

细则与多行示例见 [reference.md](../reference.md)「注释」。

---
