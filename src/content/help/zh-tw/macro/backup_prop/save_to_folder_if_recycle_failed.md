# SaveToFolderIfRecycleFailed 屬性 (BackupProp 物件)

指定是否在磁碟機沒有資源回收筒時（例如網路磁碟機），將備份儲存到備份資料夾。與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **資源回收筒無法使用時儲存到備份資料夾** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.SaveToFolderIfRecycleFailed;
object.SaveToFolderIfRecycleFailed = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolderIfRecycleFailed
object.SaveToFolderIfRecycleFailed = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Backup.SaveToFolderIfRecycleFailed = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
