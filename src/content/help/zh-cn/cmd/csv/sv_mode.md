# CSV (多个条目) 命令

## 摘要

把文档显示为指定的分隔值模式 (多个条目)。

## 说明

把文档显示为指定的分隔值模式。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **CSV** \> **(CSV)**
- [所有命令](../tools/all_commands): **CSV** \> **(CSV)**
- 工具栏: ![CSV 按钮](../../images/csv_mode.webp) (CSV)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
From EEID_SV_MODE through EEID_SV_MODE + 63 (from 22528 through 22528 + 63)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22528 + i); //i 是一个从 0 到 63 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22528 + i 'i 是一个从 0 到 63 的整数
```
