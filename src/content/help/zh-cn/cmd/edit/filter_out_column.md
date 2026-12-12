# 在列中筛选除外命令

## 摘要

筛选当前列中不包含所选文本或光标处单词的行。

## 说明

筛选当前列中的文档而不使用选取的文本或光标处的单词。

如果在选择此命令时按住 Shift 键，将保留当前的筛选条件并添加新的条件。按住 Shift 键时，菜单中的命令名称后会显示“(添加条件)”。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **高级** \> **在列中筛选除外**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

- EEID\_FILTER\_OUT\_COLUMN (4012)

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4012);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4012
```
