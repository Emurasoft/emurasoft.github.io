# 编号命令

## 摘要

在当前光标或垂直选区中插入编号。

## 说明

在光标位置、选取范围的每一行、多重所选的每个选取范围，或 CSV 模式下所选的单元格中插入编号。当执行该命令时， [**“插入编号”** 对话框](../../dlg/insert_numbering/index) 会被显示，你可以指定要插入的数字。

## 运行方法

- 默认菜单: **插入** \> **编号**
- [所有命令](../tools/all_commands): **插入** \> **编号**
- 工具栏: ![编号](../../images/numbering.webp)
- 状态栏: 无
- 默认快捷键: ALT+N
- 默认快捷键 (Mac): ⌥⌘N

## 插件命令ID

```
EEID_NUMBERING (4558)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4558);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4558
```
