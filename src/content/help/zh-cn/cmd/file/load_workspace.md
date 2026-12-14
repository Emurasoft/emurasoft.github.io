# 还原默认工作区命令

## 摘要

还原一个已保存的默认工作区状态。

## 说明

这个命令会把所有目前在 EmEditor 中打开的文档的完整的路径名称，光标位置，以及其他设定还原到用 [**保存默认工作区** 命令](save_workspace) 保存时的状态。

如果在菜单中选择此命令时按住 Ctrl 键，已打开的文档将保持打开，并添加工作区中的文档。按住 Ctrl 键时，菜单中的命令名称后会显示“(保留已打开的文档)”。

## 运行方法

- 默认菜单: **文件** \> **工作区** \> **还原默认工作区**
- [所有命令](../tools/all_commands): **文件** \> **工作区**
\> **还原默认工作区**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: ALT+0
- 默认快捷键 (Mac): ⌥⌘0

## 插件命令ID

```
EEID_LOAD_WORKSPACE (4329)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4329);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4329
```
