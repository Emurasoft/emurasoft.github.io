# 调整分隔符位置 (仅可见行) 命令

## 摘要

仅在 CSV 文档的可见行上调整分隔符位置。

## 说明

仅在 CSV 文档的可见行上调整分隔符位置。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **CSV** \> **调整分隔符位置 (仅可见行)**
- [所有命令](../tools/all_commands): **CSV** \> **调整分隔符位置 (仅可见行)**
- 工具栏: ![列/分隔符按钮](../../images/columns_separators.webp) \+ 调整分隔符位置 (仅可见行)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_ADJUST_COLUMN_VISIBLE (3901)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3901);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3901
```
