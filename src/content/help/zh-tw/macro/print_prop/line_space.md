# LineSpace 屬性 (PrintProp 物件)

指定列印時行與行之間的間距，以行高的十分之一為單位。與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **行間距** 文字方塊相對應。

### \[JavaScript\]

```javascript
n = object.LineSpace;
object.LineSpace = n;
```

### \[VBScript\]

```vbscript
n = object.LineSpace
object.LineSpace = n
```

## 備註

值可以是 -2 到 30。如果值超出此範圍，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Print.LineSpace = 2;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
