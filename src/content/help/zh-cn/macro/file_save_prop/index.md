# FileSaveProp 对象

此对象包含配置属性的 [**保存详细信息**对话框](../../dlg/properties/file/save_details/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`FileSave`](../config/file_save) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | 指定是否在文档未更改时也允许使用“保存”命令。 |
| [`DefaultExtension`](default_extension) | 指定在“另存为”对话框中没有输入扩展名时，EmEditor 添加的扩展名。 |
| [`DeleteEmpty`](delete_empty) | 指定是否在保存空文档时删除该文件。 |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | 指定是否在每次保存文件时删除行末的空格。 |
| [`Encoding`](encoding) | 指定保存文件时的编码。 |
| [`InsertReturns`](insert_returns) | 指定是否在保存文件时，在自动换行的位置插入换行符。 |
| [`NamedEntity`](named_entity) | 指定是否将编码中不存在的字符保存为 HTML 名称，例如 \&copy;。 |
| [`NameUntitled`](name_untitled) | 指定是否将无标题文档的第一行用作文件名。 |
| [`NumericEntity`](numeric_entity) | 指定是否将编码中不存在的字符保存为数字，例如 \&\#10070;。 |
| [`PromptRename`](prompt_rename) | 指定是否在重命名文件时，先显示消息再删除旧文件。 |
| [`PromptUnicode`](prompt_unicode) | 指定是否在文档包含编码中不存在的字符时显示消息。 |
| [`ReturnMethod`](return_method) | 指定保存文件时的换行符。 |
| [`TabsAsSpaces`](tabs_as_spaces) | 指定是否在保存文件时将制表符转换为空格。 |
| [`UnicodeSignature`](unicode_signature) | 指定是否在以 UTF-8 或 UTF-16 保存文件时添加 Unicode 签名 (BOM)。 |

## 示例

### \[JavaScript\]

下面的示例在每次保存文件时删除行末的空格。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
always_enabled
default_extension
delete_empty
delete_spaces_at_end
encoding
insert_returns
name_untitled
named_entity
numeric_entity
prompt_rename
prompt_unicode
return_method
tabs_as_spaces
unicode_signature
```
