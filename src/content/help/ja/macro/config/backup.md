# Backup プロパティ (Config オブジェクト)

[BackupProp オブジェクト](../backup_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Backup;
```

### \[VBScript\]

```vbscript
Set obj = object.Backup
```

## 例

### \[JavaScript\]

次の例では、バックアップをごみ箱に保存するように設定します。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
