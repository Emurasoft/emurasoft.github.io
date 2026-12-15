# 删除重复行命令

## 摘要

删除已选中文本或整个文档内的重复行。

## 说明

删除已选中文本或整个文档内的重复行。重复行中的第一行将被保留。在只读文档中或有行被隐藏 (例如被筛选) 时，此命令不可用。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **排序** \> **删除重复行**
- [所有命令](../tools/all_commands): **排序** \> **删除重复行**
- 工具栏: ![删除重复行按钮](../../images/deleteduplicatelines.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_DELETE_DUPLICATE (4564)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4564);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4564
```
