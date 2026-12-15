# 最近关闭的文件命令

## 摘要

打开一个指定的最近关闭的文档（多个项目）。

## 说明

这个命令由多个菜单项目组成，会显示一列表的最近关闭的文件。这个命令会打开一个指定的文件。所显示的最近访问的文件数
可以在 **工具** 菜单（ **工具** \> **自定义** \> **历史记录**）下的 [**自定义** 对话框](../../dlg/customize/index) 中 [**历史记录** 页面](../../dlg/customize/history/index) 上的 **最近的文件数** 文本框中设定。

如果在菜单中选择此命令时按住 Shift 键，文件将在当前窗口中打开并替换当前文档，而不是在新的标签或窗口中打开。按住 Shift 键时，菜单中的文件名称后会显示“(替换当前文档)”。如果当前文档是空的新文档，因为无论如何都会被替换，所以不会显示。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **文件** \> **打开**
\> **最近关闭的文件** \> **（选择文件名）**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
From EEID_RECENT_CLOSED_FILE1 through EEID_RECENT_CLOSED_FILE1 + 63 (from 4800 through 4800 + 63)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4800 + i);  // i 是一个从 0 到 63 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4800 + i  ' i 是一个从 0 到 63 的整数
```
