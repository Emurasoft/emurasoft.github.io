# SingleQuotes プロパティ (SpellProp オブジェクト)

1 重引用符で囲まれた文字列のスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の
\[1重引用符で囲まれた文字列\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.SingleQuotes;
object.SingleQuotes = b;
```

### \[VBScript\]

```vbscript
b = object.SingleQuotes
object.SingleQuotes = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.SingleQuotes = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
