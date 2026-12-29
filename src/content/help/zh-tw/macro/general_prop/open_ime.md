# OpenIME 屬性 (GeneralProp 物件)

指定是否在啟動 EmEditor 時開啟輸入法編輯器 (IME)。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **執行輸入法編輯程式** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.OpenIME;
object.OpenIME = b;
```

### \[VBScript\]

```vbscript
b = object.OpenIME
object.OpenIME = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.OpenIME = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
