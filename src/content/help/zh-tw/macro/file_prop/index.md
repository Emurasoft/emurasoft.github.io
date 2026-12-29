# FileProp 物件

此物件包含 **組態屬性** 中 [**檔案**頁面](../../dlg/properties/file/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`File`](../config/file) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 指定其他程式變更已開啟的檔案時，EmEditor 要執行的動作。 |
| [`DetectAll`](detect_all) | 指定是否在開啟檔案時，從所有可用的編碼中推測檔案的編碼。推測的結果可能不正確，尤其是較小的檔案。 |
| [`DetectCharset`](detect_charset) | 指定是否使用寫在檔案中的編碼，例如 HTML 中的 charset= 或 XML 中的 encoding=。 |
| [`DetectCSV`](detect_csv) | 指定是否在檔案符合第一個 CSV 格式時，以該 CSV 模式開啟檔案。 |
| [`DetectDSV`](detect_dsv) | 指定是否在檔案符合第三個 CSV 格式時，以該 CSV 模式開啟檔案。 |
| [`DetectTSV`](detect_tsv) | 指定是否在檔案符合第二個 CSV 格式時，以該 CSV 模式開啟檔案。 |
| [`DetectUnicodeSignature`](detect_unicode_signature) | 指定是否使用檔案的 Unicode 簽名 (BOM) 來選擇編碼。 |
| [`DetectUTF8`](detect_utf8) | 指定是否檢查檔案是否為 UTF-8。 |
| [`Encoding`](encoding) | 指定開啟檔案時的編碼。EmEditor 會在未偵測到其他編碼時使用此編碼。 |
| [`MonitorInterval`](monitor_interval) | 在 22.5 或之後的版本中沒有作用。 |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | 指定是否在視窗不在作用中時，只在標題上顯示檔案名稱。 |
| [`NotepadDiary`](notepad_diary) | 指定是否在每次開啟以 .LOG 開頭的檔案時，在結尾加上日期和時間。 |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | 指定是否在檔案包含不同的換行字元時顯示訊息。 |
| [`PromptInvalid`](prompt_invalid) | 指定是否在檔案包含對其編碼無效的字元時顯示訊息。 |
| [`PromptNull`](prompt_null) | 指定是否在檔案包含空值字元時顯示訊息。 |
| [`ShowFullPath`](show_full_path) | 指定是否在視窗的標題上顯示檔案的完整路徑。 |

## 範例

### \[JavaScript\]

以下範例會讓 EmEditor 在開啟檔案時偵測 UTF-8 和其他編碼。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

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
