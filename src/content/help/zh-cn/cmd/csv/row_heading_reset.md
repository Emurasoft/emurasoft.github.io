# 行标题 0 命令

## 摘要

取消冻结行标题。

## 说明

取消冻结行标题 (列)。只有在 CSV、TSV 或 DSV 模式下，此命令才可用。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **CSV** \> **标题（冻结窗格）** \> **行标题 0**
- [所有命令](../tools/all_commands): **CSV** \> **标题（冻结窗格）** \> **行标题 0**
- 工具栏: ![标题 (弹出)](../../images/heading.webp) \+ **行标题 0**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_ROW_HEADING_RESET (4091)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4091);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4091
```
