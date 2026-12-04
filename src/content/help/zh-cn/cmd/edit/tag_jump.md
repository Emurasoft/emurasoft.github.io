# 跳转至标签命令

## 摘要

跳转至标签。

## 说明

这个命令可以在运行 [**在文件中查找** 命令](../search/grep) 之后使用，或当你要解析错误日志以查找一个字符串或一个错误时。如果一个文件的路径和一个行号被显示在一行的起始位置处，这个命令会打开该文件并且跳转至有问题的行号。

## 运行方法

- 默认菜单: **编辑** \> **跳转至标签**
- [所有命令](../tools/all_commands): **编辑** \> **高级** \> **跳转至标签**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: F10

## 插件命令ID

```
EEID_TAG_JUMP (4147)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4147);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4147
```
