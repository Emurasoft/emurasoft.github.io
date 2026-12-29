# UseRecycleBin 屬性 (BackupProp 物件)

指定是否在每次儲存檔案時，將檔案的舊版本移到資源回收筒。與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **儲存備份到資源回收筒** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.UseRecycleBin;
object.UseRecycleBin = b;
```

### \[VBScript\]

```vbscript
b = object.UseRecycleBin
object.UseRecycleBin = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
