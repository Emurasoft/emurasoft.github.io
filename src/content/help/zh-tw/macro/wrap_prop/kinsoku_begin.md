# KinsokuBegin 屬性 (WrapProp 物件)

指定不能出現在換行後行首的字元。與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **行首處不允許** 文字方塊相對應。

### \[JavaScript\]

```javascript
str = object.KinsokuBegin;
object.KinsokuBegin = str;
```

### \[VBScript\]

```vbscript
str = object.KinsokuBegin
object.KinsokuBegin = str
```

## 備註

字串最多可以有 127 個字元。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Wrap.KinsokuBegin = "!?%)]},.:;";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
