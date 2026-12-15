# 垂直选择命令

## 摘要

在光标位置处(或在标尺上所指的位置处)插入垂直选择。

## 说明

在光标位置处 (或在标尺上所指的位置处)，从文档 (或仅编辑选定区域的范围) 的顶部到底部的每一行上插入垂直选择。如果 **启用多重选取** 选项处于关闭状态，或在 CSV 文档的单元格选择模式下，此命令不可用。

## 运行方法

- 默认菜单: **编辑** \> **垂直选择**
- [所有命令](../tools/all_commands): **编辑** \> **选择模式** \> **垂直选择**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_VERTICAL_SELECTION (3889)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3889);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3889
```
