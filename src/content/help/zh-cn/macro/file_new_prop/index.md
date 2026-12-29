# FileNewProp 对象

此对象包含配置属性的 [**新建文件详细信息**对话框](../../dlg/properties/file/new_details/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`FileNew`](../config/file_new) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Encoding`](encoding) | 与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **编码** 下拉列表框相对应。 |
| [`InitialFolder`](initial_folder) | 与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **初始文件夹** 文本框相对应。 |
| [`ReturnMethod`](return_method) | 与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **换行符** 下拉列表框相对应。 |
| [`SetInitialFolder`](set_initial_folder) | 与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **设置初始文件夹** 复选框相对应。 |
| [`TemplateFile`](template_file) | 与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **模板文件** 文本框相对应。 |
| [`UnicodeSignature`](unicode_signature) | 与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **添加 Unicode 签名(BOM)** 复选框相对应。 |
| [`UseTemplate`](use_template) | 与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **使用模板** 复选框相对应。 |

## 示例

### \[JavaScript\]

下面的示例将新文件的编码设置为 UTF-8。

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
encoding
initial_folder
return_method
set_initial_folder
template_file
unicode_signature
use_template
```
