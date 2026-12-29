# FileNewProp Object

This object has the settings of the [**New File Details** dialog box](../../dlg/properties/file/new_details/index) of **Configuration Properties**. To get it, use the [`FileNew`](../config/file_new) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Encoding`](encoding) | Specifies the encoding of new files. |
| [`InitialFolder`](initial_folder) | Specifies the folder that the Save As dialog box shows for a new file. It is used only if the [`SetInitialFolder`](set_initial_folder) property is true. |
| [`ReturnMethod`](return_method) | Specifies the newline character of new files. |
| [`SetInitialFolder`](set_initial_folder) | Specifies whether the Save As dialog box shows the folder of the [`InitialFolder`](initial_folder) property for a new file. |
| [`TemplateFile`](template_file) | Specifies the file whose text each new file starts with. It is used only if the [`UseTemplate`](use_template) property is true. |
| [`UnicodeSignature`](unicode_signature) | Specifies whether new files in UTF-8 or UTF-16 have a Unicode signature (BOM). |
| [`UseTemplate`](use_template) | Specifies whether a new file starts with the text of the template file. |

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
