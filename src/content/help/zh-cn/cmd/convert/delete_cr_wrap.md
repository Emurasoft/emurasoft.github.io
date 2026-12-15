# 移除换行符命令

## 摘要

移除各段落中所选行之间的换行符，以连接这些行。

## 说明

删除选定行之间的换行符，把每一段中的行连接为一行。空行会被保留。这个命令与 [**连接行** 命令](join_lines) 相似，但这个命令不会在连接的行之间插入空格，也不会删除这些行开头的空白字符。

如果没有选择内容，EmEditor 会询问是否选择整个文档。在 CSV 模式下、垂直选择或多重选择时，或有行被筛选隐藏时，此命令不可用。

## 运行方法

- 默认菜单: **转换** \> **移除换行符**
- [所有命令](../tools/all_commands): **转换** \> **移除换行符**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_DELETE_CR_WRAP (4144)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatDeleteNL);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatDeleteNL
```
