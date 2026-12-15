# 连接行命令

## 摘要

将各段落中所选的行连接为一行，并在连接的行之间插入空格。

## 说明

把每一段中选定的行连接为一行。每个被连接的行开头的空格、制表符和全角空格会被替换为一个空格。空行会被保留。与 [**移除换行符** 命令](delete_cr_wrap) 相似，但是该命令会在连接的行之间插入一个空格。

如果没有选择内容，EmEditor 会询问是否选择整个文档。在 CSV 模式下、垂直选择或多重选择时，或有行被筛选隐藏时，此命令不可用。

## 运行方法

- 默认菜单: **转换** \> **连接行**
- [所有命令](../tools/all_commands): **转换** \> **连接行**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_JOIN_LINES (4378)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatJoinLines);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatJoinLines
```
