# 删除左侧字符命令

## 摘要

删除所选内容或删除当前光标左侧的一个字符。

## 说明

删除选定文本（如果有选取的话），或删除光标左侧的一个字符如果没有任何文本被选取。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **删除**
\> **删除左侧字符**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: Backspace

## 插件命令ID

```
EEID_BACK (4186)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.DeleteLeft(1);
```

### \[VBScript\]

```vbscript
document.selection.DeleteLeft 1
```
