# 转换为 CSV (多个条目) 命令

## 摘要

把当前含有分隔值的文档或固定列宽文档转换为指定的分隔值文档 (多个条目)。

## 说明

把当前含有分隔值的文档或固定列宽文档转换为指定的分隔值文档。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **CSV** \> **转换为** \> **(CSV 格式)**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
From EEID_CONVERT_TO_SV through EEID_CONVERT_TO_SV + 63 (from 22656 through 22656 + 63)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22656 + i); //i 是一个从 0 到 63 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22656 + i 'i 是一个从 0 到 63 的整数
```
