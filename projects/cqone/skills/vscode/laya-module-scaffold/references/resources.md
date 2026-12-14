## IDEA 模板（首次安装）

```powershell
powershell -ExecutionPolicy Bypass -File projects/cqone/skills/cursor/laya-module-scaffold/scripts/install-idea-templates.ps1
```

详情：[IDEA.md](../IDEA.md)

---

## 参考模块

- 完整：`src/script/biz/bag/`
- 精简：`src/script/biz/cdk/`
- 活动（选型与标杆）：见 [acts-module](../../acts-module/SKILL.md)；X 标杆 `acts/treasureVault/`

---

## 安装为本机 Cursor Skill

将本目录链接或复制到个人 skills：

```powershell
# 符号链接（推荐）
powershell -ExecutionPolicy Bypass -File projects/cqone/scripts/install-cursor.ps1
```

或在 cqone 项目的 `.cursor/skills/` 下做项目级链接。

---

## 附加资源

- [ARCHITECTURE.md](../ARCHITECTURE.md) — 启动注册、conf 文件职责、acts 壳层
- [acts-module](../../acts-module/SKILL.md) — 活动选型差异与交付检查
- [IDEA.md](../IDEA.md) — File Templates、External Tool
