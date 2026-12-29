# FileProp オブジェクト

このオブジェクトには、構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`File`](../config/file) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 開いているファイルがほかのプログラムによって変更された時の動作を指定します。 |
| [`DetectAll`](detect_all) | ファイルを開く時に、使用できるすべてのエンコードの中からエンコードを推測するかどうかを指定します。特に小さいファイルでは、正しく推測できない場合があります。 |
| [`DetectCharset`](detect_charset) | HTML の charset= や XML の encoding= など、ファイルに書かれているエンコードを使用するかどうかを指定します。 |
| [`DetectCSV`](detect_csv) | ファイルが 1 番目の CSV フォーマットの場合に、その CSV モードで開くかどうかを指定します。 |
| [`DetectDSV`](detect_dsv) | ファイルが 3 番目の CSV フォーマットの場合に、その CSV モードで開くかどうかを指定します。 |
| [`DetectTSV`](detect_tsv) | ファイルが 2 番目の CSV フォーマットの場合に、その CSV モードで開くかどうかを指定します。 |
| [`DetectUnicodeSignature`](detect_unicode_signature) | ファイルの Unicode サイン (BOM) からエンコードを選択するかどうかを指定します。 |
| [`DetectUTF8`](detect_utf8) | ファイルを開く時に、UTF-8 を自動的に検出するかどうかを指定します。 |
| [`Encoding`](encoding) | ファイルを開く時のエンコードを指定します。ほかのエンコードが検出されない場合に使用されます。 |
| [`MonitorInterval`](monitor_interval) | Version 22.5 以上では効果がありません。 |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | ウィンドウがアクティブでない時に、タイトルにファイル名だけを表示するかどうかを指定します。 |
| [`NotepadDiary`](notepad_diary) | .LOG で始まるファイルを開くたびに、末尾に日付と時刻を追加するかどうかを指定します。 |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | ファイルに異なる種類の改行コードが含まれている場合に、メッセージを表示するかどうかを指定します。 |
| [`PromptInvalid`](prompt_invalid) | エンコードで使用できない不正な文字がファイルに含まれている場合に、メッセージを表示するかどうかを指定します。 |
| [`PromptNull`](prompt_null) | ファイルに Null 文字が含まれている場合に、メッセージを表示するかどうかを指定します。 |
| [`ShowFullPath`](show_full_path) | ウィンドウのタイトルに、ファイルの完全パスを表示するかどうかを指定します。 |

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
