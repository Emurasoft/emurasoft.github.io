# InitialFolder 속성 (FileNewProp 개체)

새 파일을 저장할 때 다른 이름으로 저장 대화 상자에 표시할 폴더를 지정합니다. [`SetInitialFolder`](set_initial_folder) 속성이 true일 때만 사용됩니다. [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **초기 폴더** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.InitialFolder;
object.InitialFolder = s;
```

### \[VBScript\]

```vbscript
s = object.InitialFolder
object.InitialFolder = s
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileNew.InitialFolder = "C:\\Work";
cfg.Save();
```

## 버전

EmEditor Professional 버전 14.1 이상에서 지원됩니다.
