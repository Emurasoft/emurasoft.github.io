# 保存为不带签名的 UTF-16BE 命令

## 摘要

使用不带签名的Unicode(UTF-16BE)编码保存当前文件。

## 说明

这个命令会用不带签名的 Unicode (UTF-16BE) 编码保存当前文件，除非文档还未被命名。如果文档无标题，会出现一个 **另存为** 对话框，让你输入一个文件名来保存文件。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **文件** \> **保存** \> **使用指定编码保存** \> **保存为不带签名的UTF-16BE**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_SAVE_UTF16BE_NOSIGN (4486)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4486);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4486
```
