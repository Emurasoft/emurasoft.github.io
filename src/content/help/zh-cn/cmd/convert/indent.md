# 增加行缩进命令

## 摘要

增加选定区域的行缩进。

## 说明

在选定区域内每行的开头插入一个制表符 (如果在 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 中选中了 **将制表符转换为空格** 复选框，则插入空格)。如果没有选择内容，这个命令会增加当前行的缩进。在 CSV 单元格选择模式下，此命令不可用。如果多行被选择了，这个命令等同于 [**制表符或增加行缩进** 命令](../edit/tab)。

## 运行方法

- 默认菜单: **转换** \> **增加行缩进**
- [所有命令](../tools/all_commands): **转换** \> **增加行缩进**
- 工具栏: ![增加行缩进](../../images/indent.webp)
- 状态栏: 无
- 默认快捷键: 无
- 默认快捷键 (Mac): ⌘]

## 插件命令ID

```
EEID_INDENT (4358)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Indent();
```

### \[VBScript\]

```vbscript
document.selection.Indent
```
