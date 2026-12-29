# FileProp 对象

此对象包含配置属性的 [**文件**页面](../../dlg/properties/file/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`File`](../config/file) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 指定其他程序更改了已打开的文件时 EmEditor 的处理方式。 |
| [`DetectAll`](detect_all) | 指定是否在打开文件时从所有可用的编码中推测编码。推测结果可能有误，尤其是对于较小的文件。 |
| [`DetectCharset`](detect_charset) | 指定是否使用文件中写明的编码，例如 HTML 中的 charset= 或 XML 中的 encoding=。 |
| [`DetectCSV`](detect_csv) | 指定是否在文件符合第一个 CSV 格式时，以该 CSV 模式打开文件。 |
| [`DetectDSV`](detect_dsv) | 指定是否在文件符合第三个 CSV 格式时，以该 CSV 模式打开文件。 |
| [`DetectTSV`](detect_tsv) | 指定是否在文件符合第二个 CSV 格式时，以该 CSV 模式打开文件。 |
| [`DetectUnicodeSignature`](detect_unicode_signature) | 指定是否根据文件的 Unicode 签名 (BOM) 选择编码。 |
| [`DetectUTF8`](detect_utf8) | 指定是否检查文件的编码是否为 UTF-8。 |
| [`Encoding`](encoding) | 指定打开文件时的编码。如果 EmEditor 未检测到其他编码，则使用此编码。 |
| [`MonitorInterval`](monitor_interval) | 在 22.5 或之后的版本中不起作用。 |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | 指定是否在窗口处于非活动状态时，只在标题中显示文件名。 |
| [`NotepadDiary`](notepad_diary) | 指定是否在每次打开以 .LOG 开头的文件时，在末尾添加日期和时间。 |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | 指定是否在文件包含不同的换行符时显示消息。 |
| [`PromptInvalid`](prompt_invalid) | 指定是否在文件包含对该编码无效的字符时显示消息。 |
| [`PromptNull`](prompt_null) | 指定是否在文件包含空字符时显示消息。 |
| [`ShowFullPath`](show_full_path) | 指定是否在窗口标题中显示文件的完整路径。 |

## 示例

### \[JavaScript\]

下面的示例让 EmEditor 在打开文件时检测 UTF-8 和其他编码。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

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
