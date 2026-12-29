# VirtualSpace 屬性 (GeneralProp 物件)

指定是否能將游標移動到行尾之後。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **啟用虛擬空格** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.VirtualSpace;
object.VirtualSpace = b;
```

### \[VBScript\]

```vbscript
b = object.VirtualSpace
object.VirtualSpace = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.VirtualSpace = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
