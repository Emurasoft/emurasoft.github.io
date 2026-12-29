# SaveToSameFolder 屬性 (BackupProp 物件)

指定是否在每次儲存檔案時，將檔案的舊版本保留在相同的資料夾中。與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **儲存備份檔案到相同的資料夾** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.SaveToSameFolder;
object.SaveToSameFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToSameFolder
object.SaveToSameFolder = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Backup.SaveToSameFolder = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
