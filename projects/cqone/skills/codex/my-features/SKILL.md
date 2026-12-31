---
name: my-features
description: cqone 功能实现前定位模块，交付时维护 MyFeatures 功能索引、详情、配置及清单。
---

# 我的功能维护（MyFeatures）

每个新功能在开发或新建 FGUI 包前必须先确定并记录模块名、主协议包、代码目录（新建或复用）及拟新增的 FGUI 包。主协议模块名与代码目录名须一致（忽略大小写和分隔符）。仅 acts 活动目录可省略协议名开头的 Act，例如 ActSummerRebate 对应 acts/summerRebate。FGUI 包名须连续包含完整协议模块名（含 Act），允许加前后缀。同一玩法多主题活动只要求首次实现的代码模块和首版 FGUI 包符合；后续复用该玩法的主题包可按主题命名，不要求包含协议名。新增独立玩法另查。复用已有代码时沿用该模块名和编号，不为新界面另建模块。无独立协议也须先确定模块名，注明复用或无协议依据。名称未定或历史命名冲突时先确认再实施，交付前复核，不自动改历史名称。

系列活动首版按 Act + 统一主题词 + 协议去掉开头 Act 后的完整关键词核对，优先于普通同名规则。仅 acts 目录可省略 Act。国庆系列统一用 NationalDay，ActBlessingTree.proto 对应 acts/nationalDayBlessingTree 和 ActNationalDayBlessingTree。主题词只加一次，其他系列先确认并登记主题词。后续复用主题包仍按原规则豁免，ActAct 始终必须改。

**仓库路径**：`C:/Users/lu/Desktop/MyFeatures`（独立 git）
**索引**：`FEATURES.md`
**详情**：`features/<FGUI主包名>.md`
**模板**：`_template.md`
**脚手架清单**：`checklists/<moduleFolder>.scaffold-checklist.txt`（**禁止**写入 cqone 工程，易误提交 SVN）

与 [code-standards](../code-standards/SKILL.md)、[laya-module-scaffold](../laya-module-scaffold/SKILL.md)、活动则另过 [acts-module](../acts-module/SKILL.md) 配套：功能代码交付后**必须**同步本库。

## cqone 功能实现前的快速定位（第一步）

当用户新增、修改或排查 cqone 功能时，先读取 `C:/Users/lu/Desktop/MyFeatures/FEATURES.md`，再读取匹配的 `features/<主FGUI包名>.md`。把详情表当作导航索引，先确定：

- 脚本目录、主 Win、Data、FnId 常量和值；
- 主 FGUI 包、组件名及附属包；
- 详情中列出的关联模块、配置表和要点。

拿到索引后，再在 cqone 中按已知目录/类名做精确定位（优先 CodeGraph，其次 `rg`），只在索引缺失时扩展到全仓库搜索。不要先从全仓库猜包名或猜模块。

例如处理 `ShopFairyLandPrivilegeGift`，先读 `features/ShopFairyLandPrivilegeGift.md`，即可得到 `src/script/biz/functionGift`、`FunctionGiftWin`、`FunctionGiftData`、`FnId.FAIRY_LAND_PRIVILEGE_GIFT` 和 `ShopFairyLandPrivilegeGiftPro/Item/ExtItem`；随后再读取 `FunctionGiftItem`、`FunctionGiftExtItem`、`FunctionGiftMo`、`FunctionGiftExtRewardMo` 等同模块类，确认实际调用链。

如果详情文件未列出某个具体模块类，沿着主 Win 的 import、`setCustomClass`、Data 的返回类型补齐定位，并在本次功能完成后把这些类补回详情的“模块类”小节，方便下次复用。

---

## 何时必须更新

新功能按首次实现时间从早到晚追加到 `FEATURES.md` 文件末尾，已有功能原位更新。

在 cqone 中完成以下任一情况后，**同一会话内**更新 MyFeatures：

1. 新建 biz/acts 功能模块（有独立 FGUI 包或主 Win）
2. 新增/变更主 FGUI 包、附属包（如商店专用 `ShopFunctionGift2`）
3. 新增/变更主 `FnId` 或 Win 注册
4. 重要决策写入详情「要点」（红点、不足弹窗顺序、包区分等）
5. **配置表**：详情「配置表」列出本功能专用/强相关表；**忽略** `Item` 道具表、`Function` 功能开放表及同类全项目基础大表
6. **脚手架/待办清单**：`*.scaffold-checklist.txt` 与同类手写清单只放 `checklists/`（或写入详情 md）；**禁止**落在 cqone `src/` 下

纯修 bug、改文案且无包名/FnId/结构变化 → 可不改索引；若有决策补充可只改详情。

---

[命中更新条件时同一会话执行更新步骤、详情字段、配置规则和自检](references/update.md)
