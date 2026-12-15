# 在列中筛选命令

## 摘要

用所选文本或光标处的单词筛选当前列中的文档。

## 说明

用所选文本或光标处的单词筛选当前列中的文档。如果没有选择文本并且光标处没有单词，则使用当前单元格的内容。只有在 CSV 模式下，此命令才可用。

如果在选择此命令时按住 Shift 键，将保留当前的筛选条件并添加新的条件。按住 Shift 键时，菜单中的命令名称后会显示“(添加条件)”。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **高级** \> **在列中筛选**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_FILTER_COLUMN (3983)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3983);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3983
```
