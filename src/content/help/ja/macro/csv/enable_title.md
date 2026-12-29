# EnableTitle プロパティ (Csv オブジェクト)

CSV フォーマットのツール バー ボタンに、[`Title`](title) プロパティの文字列を表示するかどうかを指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[ツール バー ボタンのタイトル\] チェック ボックス に相当します。

### \[JavaScript\]

```javascript
b = object.EnableTitle;
object.EnableTitle = b;
```

### \[VBScript\]

```vbscript
b = object.EnableTitle
object.EnableTitle = b
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).EnableTitle = true;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
