# 分割行命令

## 摘要

通过插入换行符和移除行尾空格来分割行。

## 说明

通过插入换行符和移除行尾空格来分割行。与 [**插入换行符** 命令](insert_cr_wrap) 相似，但是该命令会删除新行之前每一行的空格。新行的换行方式将与当前行的换行方式一致。

如果没有选择内容，EmEditor 会询问是否选择整个文档。只有在文档已换行 (不是 **不换行**) 时此命令才可用，在垂直选择或多重选择时不可用。

## 运行方法

- 默认菜单: **转换** \> **分割行**
- [所有命令](../tools/all_commands): **转换** \> **分割行**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_SPLIT_LINES (4379)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatSplitLines);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatSplitLines
```
