# PreserveReturnsClipboard 속성 (GeneralProp 개체)

텍스트를 복사하여 붙여 넣을 때 개행 문자를 그대로 유지할지 여부를 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **클립보드의 개행 문자 유지** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.PreserveReturnsClipboard;
object.PreserveReturnsClipboard = b;
```

### \[VBScript\]

```vbscript
b = object.PreserveReturnsClipboard
object.PreserveReturnsClipboard = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.PreserveReturnsClipboard = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
