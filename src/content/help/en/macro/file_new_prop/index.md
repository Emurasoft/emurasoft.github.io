# FileNewProp Object

This object has the settings of the [**New File Details** dialog box](../../dlg/properties/file/new_details/index) of **Configuration Properties**. To get it, use the [`FileNew`](../config/file_new) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Encoding`](encoding) | Corresponds to the **Encoding** drop-down list box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index). |
| [`InitialFolder`](initial_folder) | Corresponds to the **Initial Folder** text box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index). |
| [`ReturnMethod`](return_method) | Corresponds to the **Newline character** drop-down list box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index). |
| [`SetInitialFolder`](set_initial_folder) | Corresponds to the **Set initial folder** check box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index). |
| [`TemplateFile`](template_file) | Corresponds to the **Template file** text box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index). |
| [`UnicodeSignature`](unicode_signature) | Corresponds to the **Add a Unicode signature (BOM)** check box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index). |
| [`UseTemplate`](use_template) | Corresponds to the **Use template** check box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index). |

## Examples

### \[JavaScript\]

The following example makes UTF-8 the encoding of new files.

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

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
