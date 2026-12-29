# NoSpaceEdge 屬性 (GeneralProp 物件)

指定是否在未顯示行號時，讓文字緊貼視窗的左邊緣。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **視窗左邊緣不顯示空白** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.NoSpaceEdge;
object.NoSpaceEdge = b;
```

### \[VBScript\]

```vbscript
b = object.NoSpaceEdge
object.NoSpaceEdge = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.NoSpaceEdge = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
