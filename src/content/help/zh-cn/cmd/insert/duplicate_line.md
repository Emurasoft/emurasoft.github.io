# 重复行命令

## 摘要

重复当前逻辑行。

## 说明

在当前逻辑行的下方插入该行的副本。如果有选取范围，则选取范围中的所有逻辑行都会被复制到选取范围的下方。在 CSV 模式下选取了单元格时，将复制所选单元格所在的行。

## 运行方法

- 默认菜单: **插入** \> **重复行**
- [所有命令](../tools/all_commands): **插入** \> **重复行**
- 工具栏: ![重复行按钮](../../images/duplicateline.webp)
- 状态栏: 无
- 默认快捷键: CTRL+SHIFT+Y
- 默认快捷键 (Mac): ⌥⇧⌘↓

## 插件命令ID

```
EEID_DUPLICATE_LINE (4328)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.DuplicateLine();
```

### \[VBScript\]

```vbscript
document.selection.DuplicateLine
```
