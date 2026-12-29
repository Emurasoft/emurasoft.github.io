# WordWrapAfterMarks 屬性 (WrapProp 物件)

指定是否也能在標點符號之後換行。與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **允許符號後自動換行** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.WordWrapAfterMarks;
object.WordWrapAfterMarks = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrapAfterMarks
object.WordWrapAfterMarks = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrapAfterMarks = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
