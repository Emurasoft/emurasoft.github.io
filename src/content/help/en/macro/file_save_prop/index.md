# FileSaveProp Object

This object has the settings of the [**Save Details** dialog box](../../dlg/properties/file/save_details/index) of **Configuration Properties**. To get it, use the [`FileSave`](../config/file_save) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | Specifies whether the Save command is available even if the document is not changed. |
| [`DefaultExtension`](default_extension) | Specifies the extension that EmEditor adds if you do not type one in the Save As dialog box. |
| [`DeleteEmpty`](delete_empty) | Specifies whether the file is deleted if you save an empty document. |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | Specifies whether the spaces at the end of lines are deleted each time you save a file. |
| [`Encoding`](encoding) | Specifies the encoding for saving files. |
| [`InsertReturns`](insert_returns) | Specifies whether newline characters are inserted where lines wrap when you save a file. |
| [`NamedEntity`](named_entity) | Specifies whether a character that the encoding does not have is saved as its HTML name, such as \&copy;. |
| [`NameUntitled`](name_untitled) | Specifies whether EmEditor uses the first line of an untitled document as its file name. |
| [`NumericEntity`](numeric_entity) | Specifies whether a character that the encoding does not have is saved as a number, such as \&\#10070;. |
| [`PromptRename`](prompt_rename) | Specifies whether a message appears before the old file is deleted when you rename a file. |
| [`PromptUnicode`](prompt_unicode) | Specifies whether a message appears if a document has characters that the encoding does not have. |
| [`ReturnMethod`](return_method) | Specifies the newline character for saving files. |
| [`TabsAsSpaces`](tabs_as_spaces) | Specifies whether tabs are changed to spaces when you save a file. |
| [`UnicodeSignature`](unicode_signature) | Specifies whether a Unicode signature (BOM) is added when you save a file in UTF-8 or UTF-16. |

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
