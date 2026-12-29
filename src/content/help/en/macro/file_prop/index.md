# FileProp Object

This object has the settings of the [**File** page](../../dlg/properties/file/index) of **Configuration Properties**. To get it, use the [`File`](../config/file) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | Specifies what EmEditor does if another program changes an open file. |
| [`DetectAll`](detect_all) | Specifies whether EmEditor guesses the encoding from all available encodings when it opens a file. The guess can be wrong, especially for small files. |
| [`DetectCharset`](detect_charset) | Specifies whether EmEditor uses the encoding that is written in the file, such as charset= in HTML or encoding= in XML. |
| [`DetectCSV`](detect_csv) | Specifies whether a file is opened in the first CSV mode if it has this format. |
| [`DetectDSV`](detect_dsv) | Specifies whether a file is opened in the third CSV mode if it has this format. |
| [`DetectTSV`](detect_tsv) | Specifies whether a file is opened in the second CSV mode if it has this format. |
| [`DetectUnicodeSignature`](detect_unicode_signature) | Specifies whether EmEditor uses the Unicode signature (BOM) of a file to select the encoding. |
| [`DetectUTF8`](detect_utf8) | Specifies whether EmEditor checks if a file is in UTF-8. |
| [`Encoding`](encoding) | Specifies the encoding for opening files. EmEditor uses it if it does not detect another encoding. |
| [`MonitorInterval`](monitor_interval) | Has no effect in Version 22.5 or later. |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | Specifies whether the title shows only the file name while the window is not active. |
| [`NotepadDiary`](notepad_diary) | Specifies whether the date and time are added at the end each time you open a file that starts with .LOG. |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | Specifies whether a message appears if a file has different newline characters. |
| [`PromptInvalid`](prompt_invalid) | Specifies whether a message appears if a file has characters that are not valid in the encoding. |
| [`PromptNull`](prompt_null) | Specifies whether a message appears if a file has null characters. |
| [`ShowFullPath`](show_full_path) | Specifies whether the title of the window shows the full path of the file. |

## Examples

### \[JavaScript\]

The following example makes EmEditor detect UTF-8 and other encodings when it opens a file.

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
check_file_changed
detect_all
detect_charset
detect_csv
detect_dsv
detect_tsv
detect_unicode_signature
detect_utf8
encoding
monitor_interval
no_full_path_if_not_active
notepad_diary
prompt_inconsistent_returns
prompt_invalid
prompt_null
show_full_path
```
