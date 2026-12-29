# AutoIndent プロパティ (IndentProp オブジェクト)

新しい行を、前の行と同じインデントで始めるかどうかを指定します。[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[自動インデントを有効にする\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.AutoIndent;
object.AutoIndent = b;
```

### \[VBScript\]

```vbscript
b = object.AutoIndent
object.AutoIndent = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.AutoIndent = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
