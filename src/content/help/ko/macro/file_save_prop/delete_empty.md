# DeleteEmpty 속성 (FileSaveProp 개체)

비어 있는 문서를 저장하면 파일을 삭제할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **저장 시 비어 있는 파일 삭제** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DeleteEmpty;
object.DeleteEmpty = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteEmpty
object.DeleteEmpty = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteEmpty = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
