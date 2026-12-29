# Folder 속성 (BackupProp 개체)

백업 폴더를 지정합니다. "backup"과 같이 백슬래시가 없는 이름은 각 파일이 있는 폴더의 하위 폴더를 뜻합니다. 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **백업 폴더** 텍스트 상자에 해당합니다.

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

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Backup.Folder = "C:\\Backup";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
