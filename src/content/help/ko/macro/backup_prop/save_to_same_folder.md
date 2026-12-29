# SaveToSameFolder 속성 (BackupProp 개체)

파일을 저장할 때마다 이전 파일을 같은 폴더에 남겨 둘지 여부를 지정합니다. 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **같은 폴더에 백업 저장** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.SaveToSameFolder;
object.SaveToSameFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToSameFolder
object.SaveToSameFolder = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Backup.SaveToSameFolder = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
