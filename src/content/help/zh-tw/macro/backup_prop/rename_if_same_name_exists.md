# RenameIfSameNameExists 屬性 (BackupProp 物件)

指定是否在已有同名檔案時，為備份使用其他名稱。與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **如果相同檔名存在時，重新命名檔案** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.RenameIfSameNameExists;
object.RenameIfSameNameExists = b;
```

### \[VBScript\]

```vbscript
b = object.RenameIfSameNameExists
object.RenameIfSameNameExists = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Backup.RenameIfSameNameExists = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
