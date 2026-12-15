# 最近使用的文件夹列表命令

## 摘要

打开一个指定的最近访问的文件夹（多个项目）。

## 说明

这个命令由多个菜单项目组成。有了这个命令，你能选择一个包含有多个最近打开的文件的文件夹。所显示的最近访问的文件夹数
可以在 **工具** 菜单（ **工具** \> **自定义** \> **历史记录**）下的 [**自定义** 对话框](../../dlg/customize/index) 中 [**历史记录** 页面](../../dlg/customize/history/index) 上的 **最近的文件数** 文本框中设定。

## 运行方法

- 默认菜单: **系统托盘图标菜单** \> **最近使用的文件夹** \> **（选择文件夹路径）**
- [所有命令](../tools/all_commands): **文件** \> **打开**
\> **最近使用的文件夹** \> **（选择文件夹路径）**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
From EEID_FILE_MRU_FOLDER1 through EEID_FILE_MRU_FOLDER1 + 63 (from 4992 through 4992 + 63)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4992 + i);  // i 是一个从 0 到 63 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4992 + i   ' i 是一个从 0 到 63 的整数
```
