# 转到本组文档的下一个书签命令

## 摘要

转到当前群组中的下一个书签。

## 说明

把光标移动到当前群组中的下一个书签位置。如果在当前文档中不存在书签，这个命令会去到下一个文档的第一个书签位置处。如果只有一个文档有书签，这个命令会直接去到那个文档的第一个书签位置处。

## 运行方法

- 默认菜单: **书签** \> **当前群组** \> **下一个书签**
- [所有命令](../tools/all_commands): **书签** \> **当前群组** \> **下一个书签**
- 工具栏: ![转到本组文档的下一个书签](../../images/bookmarknext.webp)
- 状态栏: 无
- 默认快捷键: F2

## 插件命令ID

```
EEID_BOOKMARK_NEXT (4321)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4321);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4321
```
