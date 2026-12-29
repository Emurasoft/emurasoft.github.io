# FileProp オブジェクト

このオブジェクトには、構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`File`](../config/file) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[外部で変更された時\] ドロップダウン リスト ボックスに相当します。 |
| [`DetectAll`](detect_all) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[すべて自動検出\] チェック ボックスに相当します。 |
| [`DetectCharset`](detect_charset) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[HTML/XMLのCharsetを検出\] チェック ボックスに相当します。 |
| [`DetectCSV`](detect_csv) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[検出するCSV\] リスト ボックスの 1 番目の CSV フォーマットに相当します。 |
| [`DetectDSV`](detect_dsv) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[検出するCSV\] リスト ボックスの 3 番目の CSV フォーマットに相当します。 |
| [`DetectTSV`](detect_tsv) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[検出するCSV\] リスト ボックスの 2 番目の CSV フォーマットに相当します。 |
| [`DetectUnicodeSignature`](detect_unicode_signature) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[Unicodeサイン(BOM)を検出\] チェック ボックスに相当します。 |
| [`DetectUTF8`](detect_utf8) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[UTF-8を自動検出\] チェック ボックスに相当します。 |
| [`Encoding`](encoding) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[開く時のエンコード\] ドロップダウン リスト ボックスに相当します。 |
| [`MonitorInterval`](monitor_interval) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[監視間隔\] テキスト ボックスに相当します。 |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[非アクティブ時フルパスにしない\] チェック ボックスに相当します。 |
| [`NotepadDiary`](notepad_diary) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[メモ帳互換の日誌作成\] チェック ボックス に相当します。 |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[改行コードが不統一ファイルで警告\] チェック ボックスに相当します。 |
| [`PromptInvalid`](prompt_invalid) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[変換できない不正な文字で警告\] チェック ボックスに相当します。 |
| [`PromptNull`](prompt_null) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[Null文字を含むファイルで警告\] チェック ボックスに相当します。 |
| [`ShowFullPath`](show_full_path) | 構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[ファイル名をフルパスで表示\] チェック ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、ファイルを開く時に UTF-8 などのエンコードを自動的に検出するように設定します。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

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
