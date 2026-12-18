# 添加下一个匹配结果命令

## 摘要

将指定文本的下一个匹配结果添加到选区。

## 说明

添加指定文本的下一个匹配结果到选区。指定的文本是所选的文本，如果没有选取文本，则为光标处的单词。仅当启用了多重选取时，此命令才可用。

## 运行方法

- 默认菜单: **搜索** \> **添加下一个匹配结果**
- [所有命令](../tools/all_commands): **搜索** \> **查找/替换** \> **添加下一个匹配结果**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: CTRL+R
- 默认快捷键 (Mac): ⌘R

## 插件命令ID

```
EEID_ADD_NEXT_OCCURRENCE (4604)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4604);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4604
```
