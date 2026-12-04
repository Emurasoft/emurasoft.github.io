# 制表位化命令

## 摘要

将空格转换为制表符。

## 说明

在每一行的开头把选取的空格转换为制表符（tab）。被转换的空格数必须与一个制表符所设置的空格数相同，这个设置可以在 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 中找到。

## 运行方法

- 默认菜单: **转换** \> **将空格转换为制表符**
- [所有命令](../tools/all_commands): **转换** \> **将空格转换为制表符**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_TABIFY (4356)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Tabify();
```

### \[VBScript\]

```vbscript
document.selection.Tabify
```
