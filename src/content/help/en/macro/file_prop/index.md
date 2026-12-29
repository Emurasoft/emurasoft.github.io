# FileProp Object

This object has the settings of the [**File** page](../../dlg/properties/file/index) of **Configuration Properties**. To get it, use the [`File`](../config/file) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | Corresponds to the **Changed by another program** drop-down list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DetectAll`](detect_all) | Corresponds to the **Detect all** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DetectCharset`](detect_charset) | Corresponds to the **Detect HTML/XML charset** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DetectCSV`](detect_csv) | Corresponds to the first CSV format in the **CSV files to detect** list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DetectDSV`](detect_dsv) | Corresponds to the third CSV format in the **CSV files to detect** list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DetectTSV`](detect_tsv) | Corresponds to the second CSV format in the **CSV files to detect** list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DetectUnicodeSignature`](detect_unicode_signature) | Corresponds to the **Detect Unicode signature (BOM)** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`DetectUTF8`](detect_utf8) | Corresponds to the **Detect UTF-8** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`Encoding`](encoding) | Corresponds to the **Opening encoding** drop-down list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`MonitorInterval`](monitor_interval) | Corresponds to the **Monitor interval** text box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | Corresponds to the **Without the full path if not active** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`NotepadDiary`](notepad_diary) | Corresponds to the **Notepad-compatible diary** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | Corresponds to the **Prompt about inconsistent newline characters** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`PromptInvalid`](prompt_invalid) | Corresponds to the **Prompt if an invalid character is found** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`PromptNull`](prompt_null) | Corresponds to the **Prompt if a null character is found** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |
| [`ShowFullPath`](show_full_path) | Corresponds to the **Show the file name with the full path** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties. |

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
