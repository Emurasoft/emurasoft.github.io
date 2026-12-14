# 保存默认工作区命令

## 摘要

保存默认的工作区。

## 说明

这个命令会保存所有目前在 EmEditor 中打开的文档的完整的路径名称，光标位置，以及其他设定。 [**还原默认工作区** 命令](load_workspace) 则会还原通过这个命令保存的位置与设定。

默认情况下，此命令保存当前虚拟桌面上的文档。如果在菜单中选择此命令时按住 Shift 键，将保存所有虚拟桌面上的文档。按住 Shift 键时，菜单中的命令名称后会显示“(所有桌面)”。默认快捷键 CTRL+SHIFT+0 包含 Shift 键，因此会保存所有虚拟桌面上的文档。

## 运行方法

- 默认菜单: **文件** \> **工作区** \> **保存默认工作区**
- [所有命令](../tools/all_commands): **文件** \> **工作区**
\> **保存默认工作区**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: CTRL+SHIFT+0
- 默认快捷键 (Mac): ⌃⌘S

## 插件命令ID

```
EEID_SAVE_WORKSPACE (4330)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4330);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4330
```
