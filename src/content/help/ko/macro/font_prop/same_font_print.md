# SameFontPrint 속성 (FontProp 개체)

화면의 글꼴을 인쇄에도 사용할지 여부를 지정합니다. [**글꼴 사용자 지정** 대화 상자](../../dlg/properties/font/index)의 **화면 글꼴을 프린터 글꼴로 사용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.SameFontPrint;
object.SameFontPrint = b;
```

### \[VBScript\]

```vbscript
b = object.SameFontPrint
object.SameFontPrint = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
