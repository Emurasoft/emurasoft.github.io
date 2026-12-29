# Backup 屬性 (Config 物件)

檢索
[BackupProp 物件](../backup_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Backup;
```

### \[VBScript\]

```vbscript
Set obj = object.Backup
```

## 範例

### \[JavaScript\]

以下範例會將備份儲存到資源回收筒。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
