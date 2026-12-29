# MaxDetectLines プロパティ (Csv オブジェクト)

ファイルがこの CSV フォーマットかどうかを調べる時に、確認する行数を指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[検出最大行数\] テキスト ボックス に相当します。値は 1 以上にする必要があります。

### \[JavaScript\]

```javascript
n = object.MaxDetectLines;
object.MaxDetectLines = n;
```

### \[VBScript\]

```vbscript
n = object.MaxDetectLines
object.MaxDetectLines = n
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MaxDetectLines = 50;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
