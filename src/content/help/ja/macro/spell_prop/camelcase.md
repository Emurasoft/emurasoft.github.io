# CamelCase プロパティ (SpellProp オブジェクト)

「colorList」のような名前の各部分を、それぞれ 1 つの単語としてスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[キャメル ケースに対応\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.CamelCase;
object.CamelCase = b;
```

### \[VBScript\]

```vbscript
b = object.CamelCase
object.CamelCase = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.CamelCase = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
