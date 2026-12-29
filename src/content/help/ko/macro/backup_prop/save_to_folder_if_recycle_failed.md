# SaveToFolderIfRecycleFailed 속성 (BackupProp 개체)

네트워크 드라이브와 같이 드라이브에 휴지통이 없으면 백업을 백업 폴더에 저장할지 여부를 지정합니다. 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **휴지통 이용이 불가능할 경우 백업 폴더에 저장** 체크 박스에 해당합니다.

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

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Backup.SaveToFolderIfRecycleFailed = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
