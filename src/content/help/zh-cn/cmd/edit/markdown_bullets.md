# 无序列表命令

## 摘要

将所选的行设为无序列表，或将其还原为段落。

## 说明

将当前行或选中的行设为无序 (项目符号) 列表的项目。在 Markdown 文档中，如果这些行已经是项目符号列表项，这个命令会把它们恢复为段落。

在 HTML 文档中，这个命令会插入 HTML 标签而不是 Markdown 语法。当文档为只读时，此命令不可用。

## 运行方法

- 默认菜单: **编辑** \> **Markdown/HTML** \> **无序列表**
- [所有命令](../tools/all_commands): **编辑** \> **Markdown/HTML** \> **无序列表**
- 工具栏: ![无序列表按钮](../../images/bullets.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_MARKDOWN_BULLETS (23266)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23266);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23266
```
