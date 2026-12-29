# LineNumbersZeroBase 屬性 (GeneralProp 物件)

指定畫面上的行號和欄號是否從 0 開始。巨集中的編號不會變更。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **顯示從 0 開始的行/欄號** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.LineNumbersZeroBase;
object.LineNumbersZeroBase = b;
```

### \[VBScript\]

```vbscript
b = object.LineNumbersZeroBase
object.LineNumbersZeroBase = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.LineNumbersZeroBase = true;
cfg.Save();
```

## 版本

支援 EmEditor Professional 26.1 或更高的版本。
