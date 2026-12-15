# 设置或清除书签命令

## 摘要

为当前行设置书签,或清除当前行的书签。

## 说明

如果当前行还没有设置书签，则在当前行设置书签；如果已经设置了书签，则清除该书签。

如果选择了文本，这个命令会分别切换每一个选中行的书签，包括多重选取中的所有选区以及选中单元格所在的行。被筛选隐藏的行不会被更改。

## 运行方法

- 默认菜单: **书签** \> **设置或清除书签**
- [所有命令](../tools/all_commands): **书签** \> **设置或清除书签**
- 工具栏: ![设置或清除书签](../../images/bookmarktoggle.webp)
- 状态栏: 无
- 默认快捷键: CTRL+F2 或 Ctrl+K, K
- 默认快捷键 (Mac): ⌘F2

## 插件命令ID

```
EEID_BOOKMARK_TOGGLE (4320)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4320);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4320
```
