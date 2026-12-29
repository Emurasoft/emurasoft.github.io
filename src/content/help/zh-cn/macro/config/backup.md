# Backup 属性 (Config 对象)

检索
[BackupProp 对象](../backup_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Backup;
```

### \[VBScript\]

```vbscript
Set obj = object.Backup
```

## 示例

### \[JavaScript\]

下面的示例将备份保存到回收站。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
