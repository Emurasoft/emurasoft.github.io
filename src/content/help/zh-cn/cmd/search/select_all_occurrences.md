# 选择所有匹配结果命令

## 摘要

选择指定文本的所有匹配结果。

## 说明

选择当前文档中指定文本的所有匹配结果。指定的文本是所选的文本，如果没有选取文本，则为光标处的单词。仅当启用了多重选取时，此命令才可用。

## 运行方法

- 默认菜单: **搜索** \> **选择所有匹配结果**
- [所有命令](../tools/all_commands): **搜索** \> **查找/替换** \> **选择所有匹配结果**
- 工具栏: ![选择所有匹配结果](../../images/select_all_occurrences.webp)
- 状态栏: 无
- 默认快捷键: CTRL+Shift+A
- 默认快捷键 (Mac): ⇧⌘A

## 插件命令ID

```
EEID_SELECT_ALL_OCCURRENCES (4603)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4603);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4603
```
