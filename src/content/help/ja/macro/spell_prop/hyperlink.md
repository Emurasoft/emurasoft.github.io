# Hyperlink プロパティ (SpellProp オブジェクト)

リンクのスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[ハイパーリンク\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Hyperlink;
object.Hyperlink = b;
```

### \[VBScript\]

```vbscript
b = object.Hyperlink
object.Hyperlink = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.Hyperlink = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
