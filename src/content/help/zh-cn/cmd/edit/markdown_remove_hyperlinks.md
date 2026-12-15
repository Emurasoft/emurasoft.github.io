# 移除超链接命令

## 摘要

移除超链接。

## 说明

移除选区中的超链接，并保留其链接文本。只有在选择了文本时，此命令才可用。

在 HTML 文档中，这个命令会插入 HTML 标签而不是 Markdown 语法。当文档为只读时，此命令不可用。

## 运行方法

- 默认菜单: **编辑** \> **Markdown/HTML** \> **删除超链接**
- [所有命令](../tools/all_commands): **编辑** \> **Markdown/HTML** \> **删除超链接**
- 工具栏: ![移除超链接按钮](../../images/remove_hyperlinks.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_MARKDOWN_REMOVE_HYPERLINKS (23272)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23272
```
