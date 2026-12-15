# 用从0开始的数字字符作为列标题命令

## 摘要

使用从0开始的数字字符作为列标题。

## 说明

使用从0开始的数字字符作为列标题。这个命令等同于在 **自定义** 对话框的 [**CSV 选项** 页面](../../dlg/customize/csv_options/index) 上清除 **用字母字符作为列标题** 复选框，但选中 **用从0开始的数字字符作为列标题** 复选框的状态。只有在显示列标题时，此命令才可用。

## 运行方法

- 默认菜单: **CSV** \> **列标题类型** \> **0, 1, 2, ...**
- [所有命令](../tools/all_commands): **CSV** \> **列标题类型** \> **0, 1, 2, ...**
- 工具栏: ![标题 (弹出)](../../images/heading.webp) \+ **列标题类型** \> **0, 1, 2, ...**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_HEADER_ZERO_BASE (3988)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3988);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3988
```
