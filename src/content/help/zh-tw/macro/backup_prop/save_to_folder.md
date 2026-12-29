# SaveToFolder 屬性 (BackupProp 物件)

指定是否在每次儲存檔案時，將檔案的舊版本複製到備份資料夾。與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **儲存到備份資料夾** 核取方塊對應。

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
cfg.Backup.SaveToFolder = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
