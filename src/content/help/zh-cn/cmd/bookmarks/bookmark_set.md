# 设置书签命令

## 摘要

在当前行设置书签。

## 说明

在当前行设置书签。

如果选择了文本，这个命令会在每一个选中的行上设置书签，包括多重选取中的所有选区以及选中单元格所在的行。被筛选隐藏的行不会被更改。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **书签** \> **设置书签**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_BOOKMARK_SET (4353)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```
