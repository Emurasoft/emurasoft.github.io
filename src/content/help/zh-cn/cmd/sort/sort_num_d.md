# 按数字降序排序命令

## 摘要

把当前列中的数字按降序排序。

## 说明

在当前列中以降序来排列数字。这个命令对非数字的字符不起作用。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **排序** \> **按数字降序排序**
- [所有命令](../tools/all_commands): **排序** \> **按数字降序排序**
- 工具栏: ![按数字降序排序按钮](../../images/sorting9-0.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_SORT_NUM_D (4480)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4480);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4480
```
