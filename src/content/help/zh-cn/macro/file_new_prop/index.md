# FileNewProp 对象

此对象包含配置属性的 [**新建文件详细信息**对话框](../../dlg/properties/file/new_details/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`FileNew`](../config/file_new) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Encoding`](encoding) | 指定新文件的编码。 |
| [`InitialFolder`](initial_folder) | 指定保存新文件时“另存为”对话框显示的文件夹。仅当 [`SetInitialFolder`](set_initial_folder) 属性为 true 时使用。 |
| [`ReturnMethod`](return_method) | 指定新文件的换行符。 |
| [`SetInitialFolder`](set_initial_folder) | 指定是否在保存新文件时，让“另存为”对话框显示 [`InitialFolder`](initial_folder) 属性的文件夹。 |
| [`TemplateFile`](template_file) | 指定一个模板文件，新文件会以该文件的文本作为初始内容。仅当 [`UseTemplate`](use_template) 属性为 true 时使用。 |
| [`UnicodeSignature`](unicode_signature) | 指定是否为 UTF-8 或 UTF-16 的新文件添加 Unicode 签名 (BOM)。 |
| [`UseTemplate`](use_template) | 指定是否以模板文件的文本作为新文件的初始内容。 |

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
