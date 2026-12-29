# Script プロパティ (SpellProp オブジェクト)

スクリプトのスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の
\[スクリプト\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Script;
object.Script = b;
```

### \[VBScript\]

```vbscript
b = object.Script
object.Script = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.Script = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
