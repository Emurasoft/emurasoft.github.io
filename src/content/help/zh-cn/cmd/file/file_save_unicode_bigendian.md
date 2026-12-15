# 保存为 UTF-16BE 命令

## 摘要

用 Unicode UTF-16BE编码保存当前文件。

## 说明

这个命令会用 Unicode(UTF-16BE) 编码保存当前文件，除非文档还未被命名。如果文档无标题，会出现一个 **另存为** 对话框，让你输入一个文件名来保存文件。

是否添加 Unicode 签名 (BOM) 取决于配置属性的 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **添加一个 Unicode 签名(BOM)** 选项。要明确指定，请使用 [**保存为带签名的 UTF-16BE** 命令](save_utf16be_sign) 或 [**保存为不带签名的 UTF-16BE** 命令](save_utf16be_nosign)。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **文件** \> **保存** \> **使用指定编码保存** \> **保存为UTF-16BE**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FILE_SAVE_UNICODE_BIGENDIAN (4260)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4260);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4260
```
