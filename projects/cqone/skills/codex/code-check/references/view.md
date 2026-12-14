### E. View / 列表特有

- [ ] 虚拟列表：数据量大时是否 `setVirtual`（业务允许时）
- [ ] `itemRenderer` 内勿做重逻辑（查全表、反复 `CfgMgr` 全扫）
- [ ] 超设计尺寸列表是否外包 Com + `setVFields`（见 code-standards），避免错误撑布局导致额外刷新
