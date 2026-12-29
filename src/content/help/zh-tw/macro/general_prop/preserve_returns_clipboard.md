# PreserveReturnsClipboard 屬性 (GeneralProp 物件)

指定是否在複製和貼上文字時保留原來的換行字元。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **在剪貼簿上保留換行字元(CR/LF)** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.PreserveReturnsClipboard;
object.PreserveReturnsClipboard = b;
```

### \[VBScript\]

```vbscript
b = object.PreserveReturnsClipboard
object.PreserveReturnsClipboard = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.PreserveReturnsClipboard = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
