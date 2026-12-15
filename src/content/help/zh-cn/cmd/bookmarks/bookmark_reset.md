# 重置书签命令

## 摘要

清除当前行的书签。

## 说明

清除当前行的书签。

如果选择了文本，这个命令会清除所有选中行的书签，包括多重选取中的所有选区以及选中单元格所在的行。被筛选隐藏的行不会被更改。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **书签** \> **重置书签**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_BOOKMARK_RESET (4354)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.ClearBookmark();
```

### \[VBScript\]

```vbscript
document.selection.ClearBookmark
```
