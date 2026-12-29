# Folder 屬性 (BackupProp 物件)

指定備份資料夾。不含反斜線的名稱（例如 "backup"）表示各檔案所在資料夾的子資料夾。與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **備份資料夾** 文字方塊對應。

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Backup.Folder = "C:\\Backup";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
