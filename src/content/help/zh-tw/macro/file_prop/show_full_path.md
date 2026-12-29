# ShowFullPath 屬性 (FileProp 物件)

指定是否在視窗的標題上顯示檔案的完整路徑。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **顯示含完整路徑的檔名** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowFullPath;
object.ShowFullPath = b;
```

### \[VBScript\]

```vbscript
b = object.ShowFullPath
object.ShowFullPath = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.ShowFullPath = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
