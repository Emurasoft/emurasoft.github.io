# 立即打印命令

## 摘要

使用当前默认的打印机并不使用其他特殊选项直接打印当前文件。

## 说明

这个命令会立即打印文档，而不显示 **打印** 对话框。打印时使用 Windows 的默认打印机。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **文件** \> **打印** \> **立即打印**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FILE_PRINT_DIRECT (4115)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4115);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4115
```
