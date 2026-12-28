---
applyTo: '**'
---

仅适用于 cqone。cqone Laya 新建模块或生成业务骨架、活动脚手架、conf 与注册清单。

命中时先读 `~/.copilot/skills/laya-module-scaffold/SKILL.md`，按其中条件查阅专项，重复内容只读一次。

脚本按当前 import 区末尾、Modules.datas() 数组末尾（保留 RelateFnData.I 及其说明在最后）和 Fns.init() 末尾顺延追加，不写入或依赖旧 @scaffold 标记。手工补注册也按各分组末尾顺延，交付前用 SVN/Git diff 核对历史顺序与初始化依赖。
