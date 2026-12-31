---
applyTo: '**'
---

仅适用于 cqone。cqone Laya 新建模块或生成业务骨架、活动脚手架、conf 与注册清单。

命中时先读 `~/.copilot/skills/laya-module-scaffold/SKILL.md`，按其中条件查阅专项，重复内容只读一次。

脚本按当前 import 区末尾、Modules.datas() 数组末尾（保留 RelateFnData.I 及其说明在最后）和 Fns.init() 末尾顺延追加，不写入或依赖旧 @scaffold 标记。手工补注册也按各分组末尾顺延，交付前用 SVN/Git diff 核对历史顺序与初始化依赖。

每个新功能在开发或新建 FGUI 包前必须先确定并记录模块名、主协议包、代码目录（新建或复用）及拟新增的 FGUI 包。主协议模块名与代码目录名须一致（忽略大小写和分隔符）。仅 acts 活动目录可省略协议名开头的 Act，例如 ActSummerRebate 对应 acts/summerRebate。FGUI 包名须连续包含完整协议模块名（含 Act），允许加前后缀。同一玩法多主题活动只要求首次实现的代码模块和首版 FGUI 包符合；后续复用该玩法的主题包可按主题命名，不要求包含协议名。新增独立玩法另查。复用已有代码时沿用该模块名和编号，不为新界面另建模块。无独立协议也须先确定模块名，注明复用或无协议依据。名称未定或历史命名冲突时先确认再实施，交付前复核，不自动改历史名称。

系列活动首版按 Act + 统一主题词 + 协议去掉开头 Act 后的完整关键词核对，优先于普通同名规则。仅 acts 目录可省略 Act。国庆系列统一用 NationalDay，ActBlessingTree.proto 对应 acts/nationalDayBlessingTree 和 ActNationalDayBlessingTree。主题词只加一次，其他系列先确认并登记主题词。后续复用主题包仍按原规则豁免，ActAct 始终必须改。
