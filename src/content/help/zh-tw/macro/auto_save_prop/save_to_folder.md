# SaveToFolder 屬性 (AutoSaveProp 物件)

指定是否將檔案自動儲存到自動儲存資料夾，而不取代原始檔案。僅當此屬性為 true 時，才會儲存未命名的文件。與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **儲存到自動儲存資料夾** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.SaveToFolder;
object.SaveToFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolder
object.SaveToFolder = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.AutoSave.SaveToFolder = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
