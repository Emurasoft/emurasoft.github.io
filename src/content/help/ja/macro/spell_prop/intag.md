# InTag プロパティ (SpellProp オブジェクト)

タグの中の文字列のスペル チェックを行うかどうかを指定します。構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[タグ\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.InTag;
object.InTag = b;
```

### \[VBScript\]

```vbscript
b = object.InTag
object.InTag = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Spell.InTag = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
