# UseRecycleBin 속성 (BackupProp 개체)

파일을 저장할 때마다 이전 파일을 휴지통으로 보낼지 여부를 지정합니다. 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **백업을 위하여 휴지통 사용** 체크 박스에 해당합니다.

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

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
