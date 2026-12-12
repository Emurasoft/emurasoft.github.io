# 按字母降序排序命令

## 摘要

把当前列中的文本按字母降序排序。

## 说明

在当前列中以字母降序排序文本。如果文本不包含字母字符（A-Z和a-z），这个命令会尝试按数字值排序。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **排序** \> **按字母降序排序**
- [所有命令](../tools/all_commands): **排序** \> **按字母降序排序**
- 工具栏: ![按字母降序排序按钮](../../images/sortingz-a.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_SORT_TEXT_D (4478)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4478);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4478
```
