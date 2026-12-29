# Title プロパティ (Csv オブジェクト)

CSV フォーマットのツール バー ボタンに表示する文字列を指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[ツール バー ボタンのタイトル\] テキスト ボックス に相当します。タイトルは 1 ～ 39 文字にする必要があります。

### \[JavaScript\]

```javascript
s = object.Title;
object.Title = s;
```

### \[VBScript\]

```vbscript
s = object.Title
object.Title = s
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Title = "CSV";
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
