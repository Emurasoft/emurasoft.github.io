# Backup 속성 (Config 개체)

[BackupProp 개체](../backup_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Backup;
```

### \[VBScript\]

```vbscript
Set obj = object.Backup
```

## 예시

### \[JavaScript\]

다음 예시는 백업을 휴지통에 저장하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
