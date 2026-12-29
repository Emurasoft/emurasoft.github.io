# CamelCase 屬性 (SpellProp 物件)

指定是否將名稱（例如 "colorList"）的各個部分當作單字來檢查。與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **支援駝峰式命名法** 核取方塊相對應。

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

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Spell.CamelCase = true;
cfg.Save();
```

## 版本

支援 EmEditor 10.00 或之後的版本。
