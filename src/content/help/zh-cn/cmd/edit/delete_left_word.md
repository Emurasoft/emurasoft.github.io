# 删除左侧单词命令

## 摘要

删除当前光标左侧的单词。

## 说明

删除从光标位置到 [**左移一个单词** 命令](left_word) 会移动光标到的位置之间的文本。如果选择了文本，这个命令会删除所选内容。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **删除** \> **删除左边的字**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: CTRL+BACKSPACE
- 默认快捷键 (Mac): ⌥⌫

## 插件命令ID

```
EEID_DELETE_LEFT_WORD (4280)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.WordLeft(true,1);
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.WordLeft true,1
document.selection.Delete 1
```
