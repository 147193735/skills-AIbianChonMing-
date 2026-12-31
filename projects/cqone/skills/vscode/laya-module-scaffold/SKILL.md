---
name: laya-module-scaffold
description: cqone Laya 新建模块或生成业务骨架、活动脚手架、conf 与注册清单。
---

# Laya / cqone 模块脚手架

每个新功能在开发或新建 FGUI 包前必须先确定并记录模块名、主协议包、代码目录（新建或复用）及拟新增的 FGUI 包。主协议模块名与代码目录名须一致（忽略大小写和分隔符）。仅 acts 活动目录可省略协议名开头的 Act，例如 ActSummerRebate 对应 acts/summerRebate。FGUI 包名须连续包含完整协议模块名（含 Act），允许加前后缀。同一玩法多主题活动只要求首次实现的代码模块和首版 FGUI 包符合；后续复用该玩法的主题包可按主题命名，不要求包含协议名。新增独立玩法另查。复用已有代码时沿用该模块名和编号，不为新界面另建模块。无独立协议也须先确定模块名，注明复用或无协议依据。名称未定或历史命名冲突时先确认再实施，交付前复核，不自动改历史名称。

系列活动首版按 Act + 统一主题词 + 协议去掉开头 Act 后的完整关键词核对，优先于普通同名规则。仅 acts 目录可省略 Act。国庆系列统一用 NationalDay，ActBlessingTree.proto 对应 acts/nationalDayBlessingTree 和 ActNationalDayBlessingTree。主题词只加一次，其他系列先确认并登记主题词。后续复用主题包仍按原规则豁免，ActAct 始终必须改。

为 **cqone**（Laya + FGUI）生成业务/活动模块骨架，并按规定注册到 conf。

**配套规范**：生成代码须同时遵守 [code-standards](../code-standards/SKILL.md)。
**活动模块**：`--acts` 前须先读 [acts-module](../acts-module/SKILL.md) 完成玩法/Data 基类选型，并在交付时过活动专属检查。
**功能归档**：脚手架/新功能交付后按 [my-features](../my-features/SKILL.md) 更新 `C:/Users/lu/Desktop/MyFeatures`。
**脚手架清单**：`--full` 生成的 `*.scaffold-checklist.txt` **只写** `MyFeatures/checklists/`，**禁止**写入 cqone 工程（易误提交 SVN）。Agent 手写清单同样只放 MyFeatures。
**已有 FGUI 包**：实现前按 [fgui-ui-elements](../fgui-ui-elements/SKILL.md) 摸清 `v*` 元素，结合策划有疑先问。
**文件头 `@author`**：固定 `zhangyongkang`；勿抄参考模块或 git 用户名。

**日常 IDE**：IntelliJ IDEA 2025.1，格式化 scheme **tuoqi**（`Ctrl+Alt+L`）。

---

## 何时使用

| 场景 | 做法 |
|------|------|
| 新建 biz 模块 | 运行 `scripts/scaffold-module.js` |
| 新建 acts 模块 | 先 [acts-module](../acts-module/SKILL.md) 选型，再 `--acts` scaffold |
| 只补单个类（Data/Win/Li…） | IDEA **New → CQ Module …**（见 [IDEA.md](IDEA.md)） |
| 需要理解注册流程 | 读 [ARCHITECTURE.md](ARCHITECTURE.md) |

---

## 快速执行（Agent 必做）

1. 确认目标项目根目录（如 `C:/myPro/cqone`），且存在 `src/script/`。
2. 向用户确认：**模块名**、**biz 或 acts**、**lite / standard / full**。
3. 若为 **acts**：先按 [acts-module](../acts-module/SKILL.md) 确认玩法族、Data 模板（默认 `CommonAct*X`）、是否双组、参考模块；**未选型不得生成后当完成**。
4. 运行脚手架（路径相对于本 skill 目录）：

```bash
node projects/cqone/skills/cursor/laya-module-scaffold/scripts/scaffold-module.js <moduleName> --biz --standard --project <项目根>
```

示例：

```bash
node projects/cqone/skills/cursor/laya-module-scaffold/scripts/scaffold-module.js bag --biz --standard --project C:/myPro/cqone
node projects/cqone/skills/cursor/laya-module-scaffold/scripts/scaffold-module.js treasureVault --acts --full --project C:/myPro/cqone --dry-run
```

5. 提醒用户在 IDEA 中对新建目录 **Ctrl+Alt+L** 格式化。
6. **standard/full** 后：补 `FnId`、按 **MyFeatures/checklists/** 中清单手工改 `Protos.ts` / `RedDots.ts`（勿在工程里落 `*.scaffold-checklist.txt`）。写 `RedDots` 时遵循 [code-standards](../code-standards/SKILL.md)「红点挂载」：**兄弟页签独立 Fn 禁止互相 `addChild`**；改 Fn 分层后重审挂载。
7. **acts**：脚手架 Data 仍是普通骨架 → 按选型改为 `CommonActDataX`（或确认的其它基类）并补 GroupMo/Mo；交付过 acts-module 检查。
8. 不要替用户 commit，除非明确要求。

---

## 模式

| 模式 | 生成 | conf |
|------|------|------|
| `--lite` | Data, Event, Const, Win | 无 |
| `--standard` | 同上 | 自动 `Modules.ts` + `Fns.ts` |
| `--full` | + Pop, Mo；清单 → **`MyFeatures/checklists/<module>.scaffold-checklist.txt`**（不进工程） | 同 standard；Protos/RedDots **仅清单** |

### 硬性：清单不进工程

- **禁止**在 `src/script/**`（或任何 cqone 工程路径）创建/保留 `*.scaffold-checklist.txt`
- 默认写入：`C:/Users/lu/Desktop/MyFeatures/checklists/<folder>.scaffold-checklist.txt`
- 可用环境变量 `MY_FEATURES` 覆盖 MyFeatures 根目录
- Agent 手写待办清单同样只放 MyFeatures（可写入对应 `features/<包名>.md` 或 `checklists/`）

### conf 策略（选项 C）

- **自动**：`Modules.ts`、`Fns.ts`（`FnId.TODO` 占位）
- **手动**：`Protos.ts`、`RedDots.ts`、`Wins.ts`、`BasicViews.ts` → 见 **MyFeatures/checklists/** 清单（不进工程）

脚本按当前 import 区末尾、Modules.datas() 数组末尾（保留 RelateFnData.I 及其说明在最后）和 Fns.init() 末尾顺延追加，不写入或依赖旧 @scaffold 标记。手工补注册也按各分组末尾顺延，交付前用 SVN/Git diff 核对历史顺序与初始化依赖。

---

[安装 IDEA 模板、选择参考模块或查附加资源时读取](references/resources.md)
