## 脚手架衔接

```bash
# 先完成本 skill 选型，再：
node <laya-module-scaffold>/scripts/scaffold-module.js <moduleName> --acts --standard|--full --project C:/myPro/cqone
```

- Win：脚手架已 `extends ActWin`。
- Data：脚手架生成后改为 `CommonActDataX`（或确认的其它基类），`init` 里 `addGroupMo(...)`。
- GroupMo / Mo / GoalMo：按参考模块补；`coClass` + `moClass` 必配。
- 类名：`Act` 前缀（scaffold 对 acts 会处理）。

---
