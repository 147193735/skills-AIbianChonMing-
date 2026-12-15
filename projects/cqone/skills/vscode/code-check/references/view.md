### E. View / 列表特有

- [ ] 对照 FGUI XML 的控制器和 gear 绑定，检查代码是否重复写入 visible 等属性，验证空数据、状态恢复及组件复用。区分控制器难以表达的独立条件。

- [ ] 虚拟列表：数据量大时是否 `setVirtual`（业务允许时）
- [ ] `itemRenderer` 内勿做重逻辑（查全表、反复 `CfgMgr` 全扫）
- [ ] 超设计尺寸列表是否外包 Com + `setVFields`（见 code-standards），避免错误撑布局导致额外刷新
