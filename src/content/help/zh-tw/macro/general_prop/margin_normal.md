# MarginNormal 屬性 (GeneralProp 物件)

指定行的換行長度，以位元組為單位。僅當 [`WrapMode`](wrap_mode) 屬性為 eeWrapByChar 時才會使用。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **標準行邊界** 文字方塊相對應。

### \[JavaScript\]

```javascript
n = object.MarginNormal;
object.MarginNormal = n;
```

### \[VBScript\]

```vbscript
n = object.MarginNormal
object.MarginNormal = n
```

## 參數

`n`

指定邊距，範圍為 10 到 32767。如果值超出此範圍，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.MarginNormal = 80;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
