# 用从1开始的数字字符作为列标题命令

## 摘要

使用从1开始的数字字符作为列标题。

## 说明

使用从1开始的数字字符作为列标题。这个命令等同于在 **自定义** 对话框的 [**CSV 选项** 页面](../../dlg/customize/csv_options/index) 上同时清除 **用字母字符作为列标题** 和 **用从0开始的数字字符作为列标题** 复选框的状态。只有在显示列标题时，此命令才可用。

## 运行方法

- 默认菜单: **CSV** \> **列标题类型** \> **1, 2, 3, ...**
- [所有命令](../tools/all_commands): **CSV** \> **列标题类型** \> **1, 2, 3, ...**
- 工具栏: ![标题 (弹出)](../../images/heading.webp) \+ **列标题类型** \> **1, 2, 3, ...**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_HEADER_NUM (3986)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3986);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3986
```
