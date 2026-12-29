# AlwaysEnabled 속성 (FileSaveProp 개체)

문서가 변경되지 않았어도 저장 명령을 사용할 수 있게 할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **항상 저장 활성화** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.AlwaysEnabled;
object.AlwaysEnabled = b;
```

### \[VBScript\]

```vbscript
b = object.AlwaysEnabled
object.AlwaysEnabled = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.AlwaysEnabled = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
