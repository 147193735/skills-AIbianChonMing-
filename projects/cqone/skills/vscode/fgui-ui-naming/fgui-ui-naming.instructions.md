---
applyTo: '**'
---

仅适用于 cqone。cqone 新绑定 FGUI 元素命名、后缀校验，或用户明确要求规范历史 XML 与 TS 命名。

命中时先读 `~/.copilot/skills/fgui-ui-naming/SKILL.md`，按其中条件查阅专项，重复内容只读一次。

- 系列活动首版按 Act + 统一主题词 + 协议去掉开头 Act 后的完整关键词核对，优先于普通同名规则。仅 acts 目录可省略 Act。国庆系列统一用 NationalDay，ActBlessingTree.proto 对应 acts/nationalDayBlessingTree 和 ActNationalDayBlessingTree。主题词只加一次，其他系列先确认并登记主题词。后续复用主题包仍按原规则豁免，ActAct 始终必须改。
活动前缀 Act 只写一次。检查代码目录、类名、FGUI 包名、组件名和绑定引用，ActAct 等重复前缀属于复制错误，必须列入「必须改」并给出正确名称和定位。此项独立于协议接入状态及主题复用豁免，所有主题均查。按完整词识别，避免误报 ActActivity。

- FGUI 整包改名时，核实旧包不再被引用后，主动清理当前工作副本 bin/res/ui 下旧包专属的 <旧包名>.bin 和 <旧包名>_atlas*.png。逐文件核实归属及 SVN 状态，已跟踪且无改动的用 svn delete，已有删除不重复处理，有本地改动或归属不明时保留并报告。仅改组件名不删包。核对删除清单并提醒重新发布新包，不自动提交 SVN。
