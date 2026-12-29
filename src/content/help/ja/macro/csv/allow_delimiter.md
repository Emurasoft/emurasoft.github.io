# AllowDelimiter プロパティ (Csv オブジェクト)

引用符で囲まれたセルに、区切り文字を含めることができるかどうかを指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[引用符内の区切り文字を許可\] チェック ボックス に相当します。

### \[JavaScript\]

```javascript
b = object.AllowDelimiter;
object.AllowDelimiter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowDelimiter
object.AllowDelimiter = b
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowDelimiter = true;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
