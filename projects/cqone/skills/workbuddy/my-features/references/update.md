## 更新步骤（必做）

1. 读 `C:/Users/lu/Desktop/MyFeatures/FEATURES.md` 与 `_template.md`
2. **新建**：用 `_template.md` 创建并填写 `features/<主FGUI包名>.md`。先确认索引中没有该功能，再按首次实现时间从早到晚，将新功能逐块追加到 `FEATURES.md` 文件末尾（中文标题、包名、目录、FnId、详情链接）。禁止按活动、模块或包名插入历史记录中间。
3. **变更**：更新对应详情，必要时原位修改已有索引块，保留原顺序，禁止重复追加
4. 附属包只写在详情「FGUI」表，不单独占索引块（除非独立成功能）
5. 仅在用户明确要求提交时，才在 `C:/Users/lu/Desktop/MyFeatures` 执行 git 提交：

```bash
cd C:/Users/lu/Desktop/MyFeatures
git add FEATURES.md features/ checklists/ README.md _template.md
git commit -m "docs: add/update <中文名> (<PkgName>)"
```

---

## 详情必填字段

| 字段 | 说明 |
|------|------|
| FGUI 主包 | 与 `fgui/assets/`、`setUiResName` 一致 |
| 脚本目录 | `biz/xxx` 或 `acts/xxx` |
| 主 Win / Data | 类名 |
| FnId | 常量名 + 数值 + 绑定界面 |
| FGUI 表 | 主包 + 附属包/组件 |
| 配置表 | 本功能专用/强相关；忽略 Item、Function 等基础大表；含 SystemConstant 键 |
| 要点 | 非显而易见决策 |

---

## 配置表规则

只记**本功能**配置：

| 记 | 不记 |
|----|------|
| 玩法专用表（如 `TianGongTreasureReward`） | `Item` 道具表 |
| 按 `functionId` / `shopType` / `battlePassType` 过滤的业务表 | `Function` 功能开放表 |
| 本功能 `SystemConstant` / DesignConst 键 | 全项目通用大表（如无差别的 `Txt`、通用 `RechargeCard`） |
| 本功能 ClientSettingId（若有） | |

详情用「配置表」小节，见 `_template.md`。

---

## 自检

```
- [ ] FEATURES.md 中该功能只有一块，新增块按首次实现时间顺序追加在末尾，已有块相对顺序不变
- [ ] features/<包名>.md 已建/已更新
- [ ] FnId、包名与代码一致
- [ ] 配置表已整理（忽略 Item / Function 等基础大表）
- [ ] 若有脚手架清单：仅在 checklists/，工程内无 *.scaffold-checklist.txt
- [ ] MyFeatures 目录已 git commit（仅在用户明确要求时）
```
