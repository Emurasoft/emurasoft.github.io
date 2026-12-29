# Quote プロパティ (SpellProp オブジェクト)

引用行のスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[引用マークで始まる行\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Quote;
object.Quote = b;
```

### \[VBScript\]

```vbscript
b = object.Quote
object.Quote = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.Quote = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
