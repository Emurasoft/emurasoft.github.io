# SetInitialFolder 속성 (FileNewProp 개체)

새 파일을 저장할 때 다른 이름으로 저장 대화 상자에 [`InitialFolder`](initial_folder) 속성의 폴더를 표시할지 여부를 지정합니다. [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **초기 폴더 설정** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.SetInitialFolder;
object.SetInitialFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SetInitialFolder
object.SetInitialFolder = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileNew.SetInitialFolder = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 14.1 이상에서 지원됩니다.
