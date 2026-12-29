# DeleteSpacesAtEnd 속성 (FileSaveProp 개체)

파일을 저장할 때마다 줄 끝의 공백을 삭제할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **줄의 마지막에서 공백 삭제** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DeleteSpacesAtEnd;
object.DeleteSpacesAtEnd = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteSpacesAtEnd
object.DeleteSpacesAtEnd = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
