# 扩展选区到上一行命令

## 摘要

把选区向上扩展一行。

## 说明

把选区向上扩展一行。如果没有文本被选取，这个命令会选择从光标位置到上一行相同位置之间的内容。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **扩展选区**
\> **扩展选区到上一行**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: Shift+上移箭头
- 默认快捷键 (Mac): ⇧↑

## 插件命令ID

```
EEID_SHIFT_UP (4176)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.LineUp(true,1);
```

### \[VBScript\]

```vbscript
document.selection.LineUp true,1
```
