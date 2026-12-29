# Enabled プロパティ (SpellProp オブジェクト)

入力中にスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の
\[スペル チェックを行う\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
