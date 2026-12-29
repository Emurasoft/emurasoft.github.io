# FileSaveProp Object

This object has the settings of the [**Save Details** dialog box](../../dlg/properties/file/save_details/index) of **Configuration Properties**. To get it, use the [`FileSave`](../config/file_save) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | Corresponds to the **Always enable saving** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`DefaultExtension`](default_extension) | Corresponds to the **Default extension** text box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DeleteEmpty`](delete_empty) | Corresponds to the **Delete empty files when saving** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | Corresponds to the **Delete spaces at end of lines** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`Encoding`](encoding) | Corresponds to the **Encoding** drop-down list box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`InsertReturns`](insert_returns) | Corresponds to the **Insert Newline characters when saving** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`NamedEntity`](named_entity) | Corresponds to the **Use Named Entity Reference** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`NameUntitled`](name_untitled) | Corresponds to the **Automatically name Untitled document** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`NumericEntity`](numeric_entity) | Corresponds to the **Save Unicode as HTML/XML character reference** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`PromptRename`](prompt_rename) | Corresponds to the **Prompt before deleting the old file when renaming** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`PromptUnicode`](prompt_unicode) | Corresponds to the **Prompt when saving Unicode as ANSI** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`ReturnMethod`](return_method) | Corresponds to the **Newline character** drop-down list box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`TabsAsSpaces`](tabs_as_spaces) | Corresponds to the **Save Tabs as Spaces** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |
| [`UnicodeSignature`](unicode_signature) | Corresponds to the **Add a Unicode signature (BOM)** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index). |

## Examples

### \[JavaScript\]

The following example deletes the spaces at the end of lines each time a file is saved.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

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
