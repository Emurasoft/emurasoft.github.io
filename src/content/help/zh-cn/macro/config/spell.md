# Spell 属性 (Config 对象)

检索 [SpellProp 对象](../spell_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Spell;
```

### \[VBScript\]

```vbscript
Set obj = object.Spell
```

## 示例

### \[JavaScript\]

下面的示例只对注释进行拼写检查。

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## 版本

支持 EmEditor 10.00 或之后的版本。
