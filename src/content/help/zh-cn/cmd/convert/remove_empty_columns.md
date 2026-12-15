# 删除空列命令

## 摘要

删除 CSV 文档中的空列。

## 说明

删除 CSV 文档中的空列。空列是指该列中的所有单元格都为空，或者只包含为指定的 CSV 格式定义的两个引号 (通常为 "")。即使存在选择内容，这个命令也会检查所有列。在只读文档中或启用仅编辑选定区域模式时，此命令不可用。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **转换** \> **删除空列**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_REMOVE_EMPTY_COLUMNS (4062)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4062);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4062
```
