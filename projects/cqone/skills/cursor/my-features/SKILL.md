---
name: my-features
description: cqone 功能实现前定位模块，交付时维护 MyFeatures 功能索引、详情、配置及清单。
---

# 我的功能维护（MyFeatures）

**仓库路径**：`C:/Users/lu/Desktop/MyFeatures`（独立 git）
**索引**：`FEATURES.md`
**详情**：`features/<FGUI主包名>.md`
**模板**：`_template.md`
**脚手架清单**：`checklists/<moduleFolder>.scaffold-checklist.txt`（**禁止**写入 cqone 工程，易误提交 SVN）

与 [code-standards](../code-standards/SKILL.md)、[laya-module-scaffold](../laya-module-scaffold/SKILL.md)、活动则另过 [acts-module](../acts-module/SKILL.md) 配套：功能代码交付后**必须**同步本库。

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
