# 全选命令

## 摘要

全选。

## 说明

选择当前文档中的所有字符。在 CSV 文档的单元格选择模式下，这个命令会选择所有单元格。如果设置了标题行或标题列，第一次全选时不包括它们，第二次全选时也会选择它们。

## 运行方法

- 默认菜单: **编辑** \> **全选**
- [所有命令](../tools/all_commands): **编辑** \> **扩展选区**
\> **全选**
- 工具栏: ![全选](../../images/edit_select_all.webp)
- 状态栏: 无
- 默认快捷键: CTRL+A
- 默认快捷键 (Mac): ⌘A

## 插件命令ID

```
EEID_EDIT_SELECT_ALL (4136)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```
