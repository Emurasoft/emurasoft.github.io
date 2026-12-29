# FileProp 对象

此对象包含配置属性的 [**文件**页面](../../dlg/properties/file/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`File`](../config/file) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **被其他程序更改时** 下拉列表框相对应。 |
| [`DetectAll`](detect_all) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **全部检测** 复选框相对应。 |
| [`DetectCharset`](detect_charset) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **检测 HTML/XML 字符集** 复选框相对应。 |
| [`DetectCSV`](detect_csv) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **要检测的 CSV 文件** 列表框中的第一个 CSV 格式相对应。 |
| [`DetectDSV`](detect_dsv) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **要检测的 CSV 文件** 列表框中的第三个 CSV 格式相对应。 |
| [`DetectTSV`](detect_tsv) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **要检测的 CSV 文件** 列表框中的第二个 CSV 格式相对应。 |
| [`DetectUnicodeSignature`](detect_unicode_signature) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **检测 Unicode 签名(BOM)** 复选框相对应。 |
| [`DetectUTF8`](detect_utf8) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **检测 UTF-8** 复选框相对应。 |
| [`Encoding`](encoding) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **文件打开时的编码** 下拉列表框相对应。 |
| [`MonitorInterval`](monitor_interval) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **监控时间间隔** 文本框相对应。 |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **失去焦点时不显示完整路径** 复选框相对应。 |
| [`NotepadDiary`](notepad_diary) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **创建与记事本兼容的日志文件** 复选框相对应。 |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **换行符不一致时进行提示** 复选框相对应。 |
| [`PromptInvalid`](prompt_invalid) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **如果发现无效字符时进行提示** 复选框相对应。 |
| [`PromptNull`](prompt_null) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **如果发现空字符时进行提示** 复选框相对应。 |
| [`ShowFullPath`](show_full_path) | 与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **显示包含完整路径的文件名** 复选框相对应。 |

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
