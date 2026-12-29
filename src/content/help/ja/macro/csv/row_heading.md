# RowHeading プロパティ (Csv オブジェクト)

左端の何列を行ヘディングにするかを指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[行ヘディング\] テキスト ボックス に相当します。値は 0 ～ 8 にする必要があります。

### \[JavaScript\]

```javascript
n = object.RowHeading;
object.RowHeading = n;
```

### \[VBScript\]

```vbscript
n = object.RowHeading
object.RowHeading = n
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).RowHeading = 1;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
