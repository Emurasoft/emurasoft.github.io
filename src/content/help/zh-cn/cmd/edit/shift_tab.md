# 左移制表符或减少行缩进命令

## 摘要

将光标向左移动一个制表符或减少行缩进。

## 说明

把光标移动到上一个制表位。如果选择了文本，这个命令会减少选中行的行缩进，与 [**减少行缩进** 命令](../convert/unindent) 相同。在 CSV 文档的单元格选择模式下，这个命令会把光标移动到上一个单元格。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **水平移动光标** \> **移除Tab/减少行缩进**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无
- 默认快捷键 (Mac): ⇧⇥

## 插件命令ID

```
EEID_SHIFT_TAB (4189)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4189);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4189
```
