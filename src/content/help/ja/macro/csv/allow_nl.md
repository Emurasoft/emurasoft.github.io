# AllowNL プロパティ (Csv オブジェクト)

引用符で囲まれたセルに、改行コードを含めることができるかどうかを指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[引用符内の改行コードを許可\] チェック ボックス に相当します。

### \[JavaScript\]

```javascript
b = object.AllowNL;
object.AllowNL = b;
```

### \[VBScript\]

```vbscript
b = object.AllowNL
object.AllowNL = b
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowNL = true;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
