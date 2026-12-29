# Heading プロパティ (Csv オブジェクト)

先頭の何行を列ヘディングにするかを指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[列ヘディング\] テキスト ボックス に相当します。値は 0 ～ 8 にする必要があります。

### \[JavaScript\]

```javascript
n = object.Heading;
object.Heading = n;
```

### \[VBScript\]

```vbscript
n = object.Heading
object.Heading = n
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Heading = 1;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
