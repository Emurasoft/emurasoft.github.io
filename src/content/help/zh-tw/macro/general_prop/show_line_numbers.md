# ShowLineNumbers 屬性 (GeneralProp 物件)

指定是否在左側顯示行號。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **顯示行號** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowLineNumbers;
object.ShowLineNumbers = b;
```

### \[VBScript\]

```vbscript
b = object.ShowLineNumbers
object.ShowLineNumbers = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
