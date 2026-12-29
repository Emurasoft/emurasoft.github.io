# Spell プロパティ (Config オブジェクト)

[SpellProp オブジェクト](../spell_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Spell;
```

### \[VBScript\]

```vbscript
Set obj = object.Spell
```

## 例

### \[JavaScript\]

次の例では、コメントの中だけスペル チェックを行うように設定します。

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
