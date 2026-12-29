# IgnoreAfter プロパティ (IndentProp オブジェクト)

正規表現を指定します。この正規表現に一致する行の後では、インデントは自動的に変更されません。[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の
\[次の行の後は無視 (正規表現)\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.IgnoreAfter;
object.IgnoreAfter = s;
```

### \[VBScript\]

```vbscript
s = object.IgnoreAfter
object.IgnoreAfter = s
```

## 解説

文字列は 511 文字まで指定できます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.IgnoreAfter = "^\\s*//";
cfg.Save();
```

## バージョン

EmEditor Professional Version 9.00 以上で利用できます。
