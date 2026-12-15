# 超链接命令

## 摘要

插入超链接。

## 说明

显示 [**选择位置** 对话框](../../dlg/select_location/index)，并插入指向指定位置的超链接。如果选择了文本，所选文本会成为链接文本。

在 HTML 文档中，这个命令会插入 HTML 标签而不是 Markdown 语法。当文档为只读时，此命令不可用。

## 运行方法

- 默认菜单: **编辑** \> **Markdown/HTML** \> **超链接**
- [所有命令](../tools/all_commands): **编辑** \> **Markdown/HTML** \> **超链接**
- 工具栏: ![超链接按钮](../../images/hyperlink.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_MARKDOWN_HYPERLINK (23271)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23271);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23271
```
