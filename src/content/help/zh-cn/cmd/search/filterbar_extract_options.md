# 提取选项 (筛选工具栏) 命令

## 摘要

指定提取匹配字符串命令的选项。

## 说明

指定提取匹配字符串命令的选项。这个命令会显示 [**筛选提取选项** 对话框](../../dlg/filter_extract_options/index)，你可以在其中选择 [**提取匹配字符串** 命令](filterbar_extract_matches) 是提取每行第一个匹配的字符串还是提取所有匹配的字符串，并指定分隔符。

此命令仅在显示筛选工具栏时有效。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **搜索**
\> **筛选工具栏** \> **提取选项**
- 工具栏: ![提取选项按钮](../../images/extract_all.webp) (筛选工具栏) >  **提取选项**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FILTERBAR_EXTRACT_OPTIONS (4086)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4086);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4086
```
