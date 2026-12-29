# LineNumbersZeroBase 속성 (GeneralProp 개체)

화면의 줄 번호와 열 번호를 0부터 시작할지 여부를 지정합니다. 매크로에서 사용하는 번호는 바뀌지 않습니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **0부터 시작하는 줄/열 번호 표시** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.LineNumbersZeroBase;
object.LineNumbersZeroBase = b;
```

### \[VBScript\]

```vbscript
b = object.LineNumbersZeroBase
object.LineNumbersZeroBase = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.LineNumbersZeroBase = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 26.1 이상에서 지원됩니다.
