# 替换 >\> (查找工具栏) 命令

## 摘要

切换查找工具栏上「替换 >>」按钮的状态。

## 说明

切换查找工具栏上的「替换 >>」按钮。这会将查找工具栏在查找模式和替换模式之间切换。在替换模式下，查找工具栏会显示替换框以及 **替换下一个** 和 **替换全部** 按钮。

此命令仅在显示查找工具栏时有效。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **搜索**
\> **查找工具栏** \> **替换 >>**
- 工具栏: ![替换对话框](../../images/find_replace_dlg.webp) (查找工具栏)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FINDBAR_REPLACE_DLG (4579)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4579);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4579
```
