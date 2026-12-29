# MinDetectDelimiter プロパティ (Csv オブジェクト)

この CSV フォーマットとして検出するために、各行に必要な区切り文字の最小の数を指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[検出最小区切り文字数\] テキスト ボックス に相当します。値は 1 ～ 255 にする必要があります。

### \[JavaScript\]

```javascript
n = object.MinDetectDelimiter;
object.MinDetectDelimiter = n;
```

### \[VBScript\]

```vbscript
n = object.MinDetectDelimiter
object.MinDetectDelimiter = n
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MinDetectDelimiter = 2;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
