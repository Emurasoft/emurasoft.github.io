# DoubleQuotes プロパティ (SpellProp オブジェクト)

2 重引用符で囲まれた文字列のスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の
\[2重引用符で囲まれた文字列\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DoubleQuotes;
object.DoubleQuotes = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleQuotes
object.DoubleQuotes = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.DoubleQuotes = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
