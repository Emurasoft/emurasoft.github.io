# 提取匹配字符串 (筛选工具栏) 命令

## 摘要

提取匹配的字符串到新的文档中。

## 说明

将匹配的字符串提取到新文档中。默认情况下，只提取每行中第一个匹配的字符串。要提取所有匹配的字符串，请在 [**提取选项** 命令](filterbar_extract_options) 所显示的 [**筛选提取选项** 对话框](../../dlg/filter_extract_options/index) 中选择 **提取所有匹配的字符串**。

此命令也可在快速查看模式下使用。如果筛选仍在运行，EmEditor 会等待筛选完成。

此命令仅在显示筛选工具栏时有效。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **搜索**
\> **筛选工具栏** \> **提取匹配字符串**
- 工具栏: ![提取匹配字符串按钮](../../images/extract_all.webp) (筛选工具栏) >  **提取匹配字符串**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FILTERBAR_EXTRACT_MATCHES (4084)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4084);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4084
```
