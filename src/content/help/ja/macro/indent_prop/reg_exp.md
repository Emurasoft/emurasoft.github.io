# RegExp プロパティ (IndentProp オブジェクト)

[`Begin`](begin)、[`End`](end)、[`EndOfStatement`](end_of_statement) プロパティの値が正規表現かどうかを指定します。[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の
\[正規表現を使用する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.RegExp;
object.RegExp = b;
```

### \[VBScript\]

```vbscript
b = object.RegExp
object.RegExp = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.RegExp = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 9.00 以上で利用できます。
