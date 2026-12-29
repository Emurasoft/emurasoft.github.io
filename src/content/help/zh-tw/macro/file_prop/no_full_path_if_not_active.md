# NoFullPathIfNotActive 屬性 (FileProp 物件)

指定是否在視窗不在作用中時，只在標題上顯示檔案名稱。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **非作用中檔案不顯示完整路徑** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.NoFullPathIfNotActive;
object.NoFullPathIfNotActive = b;
```

### \[VBScript\]

```vbscript
b = object.NoFullPathIfNotActive
object.NoFullPathIfNotActive = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.NoFullPathIfNotActive = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
