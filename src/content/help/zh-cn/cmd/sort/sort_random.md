# 随机排序命令

## 摘要

随机排列行。

## 说明

以随机顺序排列行。如果选择了多行，则只对选定的行进行排序；否则对文档中的所有行进行排序。不比较任何列。在只读文档中或有行被隐藏 (例如被筛选) 时，此命令不可用。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **排序** \> **随机排序**
- [所有命令](../tools/all_commands): **排序** \> **随机排序**
- 工具栏: ![随机排序](../../images/sort_random.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_SORT_RANDOM (4003)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4003);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4003
```
