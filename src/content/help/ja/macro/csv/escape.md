# Escape プロパティ (Csv オブジェクト)

前に円記号 (バックスラッシュ) がある区切り文字を、通常の文字として扱うかどうかを指定します。\[カスタマイズ\] ダイアログ ボックスの [\[CSV\] ページ](../../dlg/customize/csv/index) の \[エスケープ文字を使用\] チェック ボックス に相当します。

### \[JavaScript\]

```javascript
b = object.Escape;
object.Escape = b;
```

### \[VBScript\]

```vbscript
b = object.Escape
object.Escape = b
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットのこの設定を変更します。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Escape = true;
editor.CsvList = csvs;
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
