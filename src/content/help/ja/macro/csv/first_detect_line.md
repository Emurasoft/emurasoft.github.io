# FirstDetectLine プロパティ (Csv オブジェクト)

ファイルがこの CSV フォーマットかどうかを調べる時に、最初に確認する行を指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[検出する最初の行\] テキスト ボックス に相当します。値は 1 から始まる行番号で、1 ～ 100 です。

### \[JavaScript\]

```javascript
n = object.FirstDetectLine;
object.FirstDetectLine = n;
```

### \[VBScript\]

```vbscript
n = object.FirstDetectLine
object.FirstDetectLine = n
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).FirstDetectLine = 3;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
