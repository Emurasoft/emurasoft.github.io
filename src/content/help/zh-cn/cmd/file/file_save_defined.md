# 要保存的编码列表命令

## 摘要

用一个指定的编码(多个项目)保存当前文件。

## 说明

这个命令由多个项目组成，你可以选择预先定义的编码。如果文档有标题，这个命令会把当前文件用指定的编码保存。如果文档文档没有标题，则会出现一个 **另存为** 对话框，让你能输入一个文件名来保存文件。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **文件** \> **保存**
\> **以指定编码保存** \> **(选择编码)**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
From EEID_FILE_SAVE_DEFINED through EEID_FILE_SAVE_DEFINED + 255 (from 7680 through 7680 + 255)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(7680 + i);  // i 是一个从 0 到 255 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 7680 + i  ' i 是一个从 0 到 255 的整数
```
