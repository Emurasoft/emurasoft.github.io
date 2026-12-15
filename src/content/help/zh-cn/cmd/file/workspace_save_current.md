# 保存工作区命令

## 摘要

保存工作区到当前工作区文件中。

## 说明

这个命令会保存目前在 EmEditor 中所有当前打开的文档的完整路径名称，光标位置以及其他设定到当前的工作区文件中。用 [**打开工作区** 命令](workspace_open) 会还原通过这个命令所保存的位置以及设定。

默认情况下，此命令保存当前虚拟桌面上的文档。如果在菜单中选择此命令时按住 Shift 键，将保存所有虚拟桌面上的文档。按住 Shift 键时，菜单中的命令名称后会显示“(所有桌面)”。

## 运行方法

- 默认菜单: **文件** \> **工作区** \> **保存工作区**
- [所有命令](../tools/all_commands): **文件** \> **工作区**
\> **保存工作区**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_WORKSPACE_SAVE_CURRENT (3926)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3926);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3926
```
