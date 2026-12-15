# 减少行缩进命令

## 摘要

减少选定区域的行缩进。

## 说明

在选定区域内通过删除每行开头的一个制表符 (或最多相当于一个制表符宽度的空格) 来减少行缩进。如果没有选择内容，这个命令会减少当前行的缩进。在 CSV 单元格选择模式下，此命令不可用。如果多行被选取了，这个命令等同于 [**左移制表符或减少行缩进** 命令](../edit/shift_tab)。

## 运行方法

- 默认菜单: **转换** \> **减少行缩进**
- [所有命令](../tools/all_commands): **转换** \> **减少行缩进**
- 工具栏: ![减少行缩进](../../images/unindent.webp)
- 状态栏: 无
- 默认快捷键: SHIFT + TAB
- 默认快捷键 (Mac): ⌘[

## 插件命令ID

```
EEID_UNINDENT (4359)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.UnIndent();
```

### \[VBScript\]

```vbscript
document.selection.UnIndent
```
