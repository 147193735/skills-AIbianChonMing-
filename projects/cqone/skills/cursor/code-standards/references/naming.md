## 命名（摘要）


| 类别 | 规则 | 示例 |
|------|------|------|
| 模块文件夹 | 小驼峰，尽量单词 | `bag`, `shop`, `alienLand` |
| 类名 | 大驼峰；ctrl/data 以模块名开头 | `ShopData`, `ShopAlienLandWin` |
| 常量 | 全大写下划线 | `ALIEN_LAND_SHOP` |
| 成员/参数 | 小驼峰 | `shopType`, `good` |
| 视图子节点 | `v` + 用途 + **类型简写后缀** | `vMonsterNameTxt`, `vPassRewardBtn`, `vDrawMv`（详见 [fgui-ui-naming](../../fgui-ui-naming/SKILL.md)） |
| 缩写 | 用约定简写，不自造 | win/btn/txt/num/fn/cur/mv |

全大写缩写进驼峰时首字母大写其余小写：`UTF` → `Utf`。

**同一概念全项目一词**：例如异界商店用 `AlienLand`，勿混用 `DifferentWord` / `yjsc` 等于义异名类名。

---

## 类后缀（cqone 约定）

| 后缀 | 含义 |
|------|------|
| `Data` | 模块数据，单例 `static readonly I` |
| `Event` | 模块事件常量（**可选**；简单全量刷新勿建，见 data.md） |
| `Const` | 零散常量（枚举另建类，无 Const 后缀） |
| `Mo` | 业务信息对象 |
| `Co` / `Po` | 配置 / 协议（工具生成，勿手写） |
| `Win` / `Pop` | 功能页 / 弹窗；窗口职责与后缀按最终交互判定，`WIN_POP` 居中弹窗用 `Pop` |
| `Cell` / `Li` / `Item` | 格子 / 列表项 |
| `Com` | 可复用组件 |

---

## 方法命名

| 场景 | 前缀/形式 |
|------|-----------|
| 布尔状态 | `is` / `has` / `can` / `need` / `allow` |
| 协议回调 | `onSC...` / `onCS...`（去 Po 后缀） |
| 请求协议 | `req...` |
| 刷新视图 | `refresh...` |
| 事件响应 | `on...`（如 `onAddedToStage`） |

布尔状态优先 **getter**（与 `isBuyRedDot` 一致），避免 `isXxx()` 方法却当属性用。

---

常量用 UPPER_SNAKE_CASE，XxxFo 表功能对象，XxxPo 表协议对象。
