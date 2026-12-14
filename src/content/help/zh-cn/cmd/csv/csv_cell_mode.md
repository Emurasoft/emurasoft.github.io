# 单元格选择模式命令

## 摘要

在 CSV 文档中切换单元格选择模式。

## 说明

在 CSV 文档中编辑当前单元格。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **CSV** \> **单元格选择模式**
- [所有命令](../tools/all_commands): **CSV** \> **单元格选择模式**
- 工具栏: ![单元格选择模式按钮](../../images/cell_selection_mode.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_CSV_CELL_MODE (3959)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3959);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3959
```
