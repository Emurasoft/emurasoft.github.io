# FileSaveProp 对象

此对象包含配置属性的 [**保存详细信息**对话框](../../dlg/properties/file/save_details/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`FileSave`](../config/file_save) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **总是启用保存(即使文件未被修改)** 复选框相对应。 |
| [`DefaultExtension`](default_extension) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **默认扩展名** 文本框相对应。 |
| [`DeleteEmpty`](delete_empty) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **保存时删除空文件** 复选框相对应。 |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **删除行末空格** 复选框相对应。 |
| [`Encoding`](encoding) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **编码** 下拉列表框相对应。 |
| [`InsertReturns`](insert_returns) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **保存时插入换行符** 复选框相对应。 |
| [`NamedEntity`](named_entity) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **使用命名实体引用** 复选框相对应。 |
| [`NameUntitled`](name_untitled) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **自动为无标题文档命名** 复选框相对应。 |
| [`NumericEntity`](numeric_entity) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **把 Unicode 保存为 HTML/XML 字符引用** 复选框相对应。 |
| [`PromptRename`](prompt_rename) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **更名时在删除旧文件前提示** 复选框相对应。 |
| [`PromptUnicode`](prompt_unicode) | 与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **当保存 Unicode 为 ANSI 时进行提示** 复选框相对应。 |
| [`ReturnMethod`](return_method) | 与在 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **换行符** 下拉列表框相对应。 |
| [`TabsAsSpaces`](tabs_as_spaces) | 与在 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **把 Tab 保存为空格** 复选框相对应。 |
| [`UnicodeSignature`](unicode_signature) | 与在 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **添加一个 Unicode 签名(BOM)** 复选框相对应。 |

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
