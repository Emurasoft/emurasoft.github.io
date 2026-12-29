# LinesCell プロパティ (Csv オブジェクト)

1 つのセルに含めることができる改行コードの数を指定します。[`AllowNL`](allow_nl) プロパティが true の場合にだけ使用されます。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[セル内の最大改行数\] テキスト ボックス に相当します。値は 1 ～ 10,000,000 にする必要があります。

### \[JavaScript\]

```javascript
n = object.LinesCell;
object.LinesCell = n;
```

### \[VBScript\]

```vbscript
n = object.LinesCell
object.LinesCell = n
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).LinesCell = 100;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
