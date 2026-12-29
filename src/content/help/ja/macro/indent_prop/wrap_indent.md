# WrapIndent プロパティ (IndentProp オブジェクト)

折り返した部分を、その行のインデントの位置から始めるかどうかを指定します。[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の
\[折り返しインデント\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.WrapIndent;
object.WrapIndent = b;
```

### \[VBScript\]

```vbscript
b = object.WrapIndent
object.WrapIndent = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.WrapIndent = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
