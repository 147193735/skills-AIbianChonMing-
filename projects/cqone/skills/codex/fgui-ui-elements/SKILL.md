---
name: fgui-ui-elements
description: cqone 新建 FGUI 包、搭建 UI、图集占位、编辑器模拟、既有包接入、界面元素清单、拷贝生成代码、vFields 绑定前核实 XML。
---

# FGUI 界面搭建与元素发现

## 新建包与编辑器模拟（必做）

- 每个新包至少创建 `fgui/assets/<包名>/img/`。没有本包合图素材时，放几张不同的原创小 PNG，在 `package.xml` 用唯一 ID、`path="/img/"` 登记，未引用则设 `exported="true"`，走默认图集。空目录、跨包引用、独立纹理不能代替本包合图。正式素材到位后替换或清理占位及登记。
- 新增业务控制器、新增页面或调整页序及含义时，逐页填写 FGUI 编辑器「备注」列（含布尔页和默认页）。用中文写明业务状态或显示效果，如 `vCanTransfer` 的「不可转移」「可转移」。控制器 alias、页名 no/yes 和 TS 注释均不能替代。XML 在 controller 下写 `<remark page="0" value="不可转移"/>`、`<remark page="1" value="可转移"/>`。page 按从 0 开始的页面索引填写，即使 `pages="0,no,2,yes"` 也填 0、1，保留原页 ID 和 gear 引用。
- 动态列表含嵌套奖励、页签均补代表性 `<item>`，勾选发布时自动清空 `autoClearItems="true"`。需要父级模拟的子控制器设 `exported="true"`，逐项用 `controllers="vSide,1,vAction,0"` 等实际名称、页 ID 和属性模拟位置及状态。检查空态遮挡、滚动边界，不写 TS 假数据。
- 模块已有 TS 时，先用 `python C:/myPro/cqone-tools/cq.py check 模块目录名 --detail` 联查 XML，近期改动可追加 `--changed-ui`。逐条复核 findings 与 reviews，动态包、中文备注语义、遮挡及发布效果仍需人工确认。
- 核对图片、XML、预览项和控制器引用。发布后核验 `<包名>_atlas*.png`；未发布须说明，不手写 bin 产物。

- 系列活动首版按 Act + 统一主题词 + 协议去掉开头 Act 后的完整关键词核对，优先于普通同名规则。仅 acts 目录可省略 Act。国庆系列统一用 NationalDay，ActBlessingTree.proto 对应 acts/nationalDayBlessingTree 和 ActNationalDayBlessingTree。主题词只加一次，其他系列先确认并登记主题词。后续复用主题包仍按原规则豁免，ActAct 始终必须改。
活动前缀 Act 只写一次。检查代码目录、类名、FGUI 包名、组件名和绑定引用，ActAct 等重复前缀属于复制错误，必须列入「必须改」并给出正确名称和定位。此项独立于协议接入状态及主题复用豁免，所有主题均查。按完整词识别，避免误报 ActActivity。

每个新功能在开发或新建 FGUI 包前必须先确定并记录模块名、主协议包、代码目录（新建或复用）及拟新增的 FGUI 包。主协议模块名与代码目录名须一致（忽略大小写和分隔符）。仅 acts 活动目录可省略协议名开头的 Act，例如 ActSummerRebate 对应 acts/summerRebate。FGUI 包名须连续包含完整协议模块名（含 Act），允许加前后缀。同一玩法多主题活动只要求首次实现的代码模块和首版 FGUI 包符合；后续复用该玩法的主题包可按主题命名，不要求包含协议名。新增独立玩法另查。复用已有代码时沿用该模块名和编号，不为新界面另建模块。无独立协议也须先确定模块名，注明复用或无协议依据。名称未定或历史命名冲突时先确认再实施，交付前复核，不自动改历史名称。

**目的**：写业务代码前先掌握「界面上已有哪些 `v*` 元素」，再结合策划文档；对作用不明的元素**主动询问**，避免猜绑。

**数据源**：仓库 `fgui/assets/<包名>/`（与编辑器插件同源，**不依赖** FairyGUI 是否打开）。
**插件对照**：`C:/Users/lu/AppData/Roaming/FairyGUI-Editor/plugins/ui-extensions` 的「拷贝生成代码」；规则见 [reference.md](reference.md)。

配套：[code-standards](../code-standards/SKILL.md)（类/方法/`v*` 注释）、[fgui-ui-naming](../fgui-ui-naming/SKILL.md)（**`v*` 语义+类型后缀命名 / 改名**）、[laya-module-scaffold](../laya-module-scaffold/SKILL.md)、[my-features](../my-features/SKILL.md)、活动另过 [acts-module](../acts-module/SKILL.md)。

---

## 何时必须先做

在以下任一场景，**写 Win/Pop/Item 逻辑或声明 `v*` 字段之前**执行本 skill：

1. 用户给出 **FGUI 包名**（或 MyFeatures / 需求里已有包名）
2. 基于已有 FGUI 包实现 / 改界面逻辑
3. 对照策划文档做交互绑定时

纯改 Data/协议且不碰 UI → 可跳过。

---

## Agent 必做流程

```
- [ ] 1. 确认包名（及可选：主组件名如 XxxWin）
- [ ] 2. 列出/解析该包界面元素（脚本或读 XML）
- [ ] 3. 对照策划文档：能确定作用的记下；不确定的列成问题问用户
- [ ] 4. 用户确认后再写字段声明与 initUi 绑定
```

### 1. 定位资源

| 输入 | 路径 |
|------|------|
| 包名 `Pkg` | `{项目根}/fgui/assets/Pkg/package.xml` |
| 组件 | 同目录下 `*.xml`（`package.xml` 的 `<component name="...">`） |

项目根：当前 cqone 仓库（如 `C:/myPro/cqone5`）。若包不存在，先问用户包名是否写错或未出包。

### 2. 获取元素清单（优先脚本）

在 skill 目录执行（把 `PROJECT` / `Pkg` 换成实际值）：

```bash
node scripts/list-fgui-fields.js --root PROJECT --pkg Pkg
# 只看某一个界面：
node scripts/list-fgui-fields.js --root PROJECT --pkg Pkg --com XxxWin
```

输出：按组件分组的 `v*` 字段声明（类型规则与「拷贝生成代码」对齐）。
脚本不可用时：直接读各组件 xml 的 `displayList` / `controller` / `transition`，规则见 [reference.md](reference.md)。

### 3. 结合策划、有疑必问

拿到清单后：

- **能从命名 + 策划对应上的**：直接用于实现（如 `vChallenge` ↔ 挑战按钮）。
- **命名模糊、策划未写、或多个候选**：向用户提问，例如：
  - 「`vToday` / `vTomorrow` 是否对应今日/明日属性展示？」
  - 「列表 `vFloors` 的 item 是否用包内 `FiveElementsTowerItem`？」
  - 「控制器 `vIsLastTwo` 的两页分别表示什么？」
- **默认忽略**（一般不绑业务）：`vFrame`、`vClose`（与插件 `config.json` 一致）；父类已处理的框体字段勿重复纠结。

**禁止**：在未确认前把模棱两可的节点猜成业务按钮/列表并写死逻辑。

### 4. 落到代码

- 字段声明与清单一致；`v*` **默认不加注释**（code-standards）。
- **命名**：语义 + 类型后缀（`vMonsterNameTxt`、`vPassRewardBtn`），见 [fgui-ui-naming](../fgui-ui-naming/SKILL.md)；本 skill 只负责发现与绑定，不替代命名规范。
- 运行时赋值靠 `UiUtil.setVFields`（基类通常已调）；子 Com 外包时用 `UiUtil.setVFields(com, this)`。
- **挂到 Win 的子组件内红点等**：勿用泛名 `vRedDot`。多次 `setVFields(子Com, this)` 会按**同名覆盖** Win 字段；应用业务语义名（如入口按钮 `vPassRewardBtn` 内红点 → `vPassRewardRedDot`），与 Win 声明一致。组件自身类内部用的 `vRedDot`（不抬到 Win）可保留。
- 公共组件类型以 `BasicViews.setCustomClass` / 脚本解析结果为准，勿重复 `setCustomClass` 已注册名。

---

[需要插件能力对照或排查生成差异时查阅](references/plugin.md)

**FGUI 显示列表层级（必查）**：以 FairyGUI-layabox 和 LayaAir 2.13.1 WebGL 为准。先保证所有状态的遮挡、点击、裁剪、动效和字段绑定正确。按实际可见绘制顺序，在可安全调序的范围内优先连续放置共享底层纹理的底板、九宫格及装饰，再集中普通文字，减少图文反复交替。业务组按需使用，允许跨业务区连续排图，不强制组内相邻或为合批新增容器。屏幕适配另查。

例：冠名面板的同图集底板和分隔线可先画，输入底图保持在输入文字下方。检查实际图集页、文字贴图、混合与裁剪状态；同包、同类型不保证同批。按钮、列表、遮罩、特效需看内部绘制与边界，不机械跨越。切换控制器、检查文字与点击；不默认开启文字延迟提交。

## 自检

- [ ] 核对各状态的绘制顺序、同图集连续性、图文切换与交互遮挡，区分静态机会和实测结果。

```
- [ ] 已读取目标包（及主 Win/Pop）的 v* 清单
- [ ] 策划对不上的元素已提问，未瞎猜
- [ ] 字段类型与清单/BasicViews 一致
- [ ] 未把 vFrame/vClose 当业务点纠结（除非需求明确）
```

- FGUI 整包改名时，核实旧包不再被引用后，主动清理当前工作副本 bin/res/ui 下旧包专属的 <旧包名>.bin 和 <旧包名>_atlas*.png。逐文件核实归属及 SVN 状态，已跟踪且无改动的用 svn delete，已有删除不重复处理，有本地改动或归属不明时保留并报告。仅改组件名不删包。核对删除清单并提醒重新发布新包，不自动提交 SVN。
