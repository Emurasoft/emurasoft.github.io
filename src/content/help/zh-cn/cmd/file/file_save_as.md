# 另存为命令

## 摘要

使用一个新的名称保存当前文件。

## 说明

这个命令会显示一个 **另存为** 对话框，让你能输入一个文件名来保存当前被打开的文件，并制定一个文件类型，编码，换行方式以及目标文件夹。

如果你想要用同样的名称来保存一个已命名的文件，请使用 [**保存** 命令](file_save)。

## 运行方法

- 默认菜单: **文件** \> **另存为**
- [所有命令](../tools/all_commands): **文件** \> **保存**
\> **另存为**
- 工具栏: ![另存为按钮](../../images/save_as.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FILE_SAVE_AS (4100)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4100);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4100
```
