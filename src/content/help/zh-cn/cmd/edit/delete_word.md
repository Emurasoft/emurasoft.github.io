# 删除单词命令

## 摘要

删除当前光标所在位置的单词。

## 说明

删除光标处的单词，包括该单词后面的空格。如果在光标位置处没有文本的话，这个命令将删除空格。如果选择了文本，这个命令会删除所选内容。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **删除** \> **删除单词**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: CTRL+SHIFT+DELETE
- 默认快捷键 (Mac): ⌥⇧⌦

## 插件命令ID

```
EEID_DELETE_WORD (4194)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4194);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4194
```
