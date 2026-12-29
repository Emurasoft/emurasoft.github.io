# SaveToFolder 속성 (AutoSaveProp 개체)

자동 저장할 때 원본 파일을 덮어쓰지 않고 자동 저장 폴더에 저장할지 여부를 지정합니다. 제목 없는 문서는 이 속성이 true일 때만 저장됩니다. 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **자동 저장 폴더에 저장** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.SaveToFolder;
object.SaveToFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolder
object.SaveToFolder = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.AutoSave.SaveToFolder = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
