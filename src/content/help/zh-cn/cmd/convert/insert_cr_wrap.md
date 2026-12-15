# 插入换行符命令

## 摘要

在当前选定区域内的换行点插入换行符。

## 说明

在当前选定区域的换行点插入换行符。这个命令与 [**分割行** 命令](split_lines) 相似， 但这个命令不会删除新行前的每一行的空格。新行的换行方式将与当前行的换行方式一致。

如果没有选择内容，EmEditor 会询问是否选择整个文档。只有在文档已换行 (不是 **不换行**) 时此命令才可用，在垂直选择或多重选择时不可用。

## 运行方法

- 默认菜单: **转换** \> **插入换行符**
- [所有命令](../tools/all_commands): **转换** \> **插入换行符**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_INSERT_CR_WRAP (4143)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatInsertNL);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatInsertNL
```
