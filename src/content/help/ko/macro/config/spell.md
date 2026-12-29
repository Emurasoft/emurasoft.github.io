# Spell 속성 (Config 개체)

[SpellProp 개체](../spell_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Spell;
```

### \[VBScript\]

```vbscript
Set obj = object.Spell
```

## 예시

### \[JavaScript\]

다음 예시는 주석에서만 맞춤법을 검사하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 10.00 이상에서 지원됩니다.
