# 合并行命令

## 摘要

合并 CSV 文档中垂直相邻的重复单元格。

## 说明

此命令会显示 [**合并行** 对话框](../../dlg/combine_lines/index) 来合并 CSV 文档中垂直相邻的重复单元格。当有行被隐藏 (例如被筛选) 时，此命令不可用。

## 运行方法

- 默认菜单: **CSV** \> **高级** \> **合并行**
- [所有命令](../tools/all_commands): **CSV** \> **高级** \> **合并行**
- 工具栏: ![列/分隔符按钮](../../images/columns_separators.webp) \+ **合并行**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_COMBINE_LINES (4060)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4060);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4060
```
