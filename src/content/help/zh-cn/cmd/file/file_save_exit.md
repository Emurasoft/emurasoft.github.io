# 保存并关闭命令

## 摘要

保存并关闭当前文件。

## 说明

把变更保存为，并关闭当前文档。

如果在菜单中选择此命令时按住 Shift 键，将与 [**保存并全部关闭** 命令](save_exit_all) 一样保存并关闭所有窗口中的文档。按住 Shift 键时，菜单中的命令名称后会显示“(所有窗口)”。

## 运行方法

- 默认菜单: **文件** \> **保存并关闭**
- [所有命令](../tools/all_commands): **文件** \> **关闭**
\> **保存并关闭**
- 工具栏: ![保存并关闭按钮](../../images/filesaveexit.webp)
- 状态栏: 无
- 默认快捷键: CTRL+E
- 默认快捷键 (Mac): ⌃⌘W

## 插件命令ID

```
EEID_FILE_SAVE_EXIT (4116)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4116);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4116
```
