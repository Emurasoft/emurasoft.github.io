# 列标题命令

## 摘要

显示或隐藏列标题。

## 说明

在所有 CSV 文档中显示或隐藏列标题。这个命令会选中或清除 **自定义** 对话框的 [**CSV 选项** 页面](../../dlg/customize/csv_options/index) 上的 **显示列标题** 复选框。选中此复选框时，在选择了某个 CSV 格式时 EmEditor 会显示列标题。只有在 CSV、TSV 或 DSV 模式下，此命令才可用。

## 运行方法

- 默认菜单: **CSV** \> **列标题**
- [所有命令](../tools/all_commands): **CSV** \> **列标题**
- 工具栏: ![标题 (弹出)](../../images/heading.webp) \+ **列标题**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_HEADER_TOGGLE (3985)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3985);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3985
```
