# RenameIfSameNameExists 속성 (AutoSaveProp 개체)

같은 이름의 파일이 있으면 자동 저장된 파일에 다른 이름을 붙일지 여부를 지정합니다. 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **같은 파일 이름이 존재할 경우 이름 변경** 체크 박스에 해당합니다.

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

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.AutoSave.RenameIfSameNameExists = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
