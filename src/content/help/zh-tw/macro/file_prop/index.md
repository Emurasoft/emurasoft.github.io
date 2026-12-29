# FileProp 物件

此物件包含 **組態屬性** 中 [**檔案**頁面](../../dlg/properties/file/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`File`](../config/file) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **被其他程式變更時** 下拉清單方塊相對應。 |
| [`DetectAll`](detect_all) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **偵測全部** 核取方塊相對應。 |
| [`DetectCharset`](detect_charset) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **偵測 HTML/XML 字元集** 核取方塊相對應。 |
| [`DetectCSV`](detect_csv) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **要偵測的 CSV 檔案** 清單方塊中的第一個 CSV 格式相對應。 |
| [`DetectDSV`](detect_dsv) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **要偵測的 CSV 檔案** 清單方塊中的第三個 CSV 格式相對應。 |
| [`DetectTSV`](detect_tsv) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **要偵測的 CSV 檔案** 清單方塊中的第二個 CSV 格式相對應。 |
| [`DetectUnicodeSignature`](detect_unicode_signature) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **偵測 Unicode 簽名(BOM)** 核取方塊相對應。 |
| [`DetectUTF8`](detect_utf8) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **偵測 UTF-8** 核取方塊相對應。 |
| [`Encoding`](encoding) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **檔案開啟時的編碼** 下拉清單方塊相對應。 |
| [`MonitorInterval`](monitor_interval) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **監控時間間隔** 文字方塊相對應。 |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **非作用中檔案不顯示完整路徑** 核取方塊相對應。 |
| [`NotepadDiary`](notepad_diary) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **建立與記事本相容的日誌檔案** 核取方塊相對應。 |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **換行字元不一致時進行提示** 核取方塊相對應。 |
| [`PromptInvalid`](prompt_invalid) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **發現無效字元時進行提示** 核取方塊相對應。 |
| [`PromptNull`](prompt_null) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **發現空值字元時進行提示** 核取方塊相對應。 |
| [`ShowFullPath`](show_full_path) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **顯示含完整路徑的檔名** 核取方塊相對應。 |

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
