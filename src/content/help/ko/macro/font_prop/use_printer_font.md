# UsePrinterFont 속성 (FontProp 개체)

글꼴 목록에 기본 프린터의 글꼴을 포함할지 여부를 지정합니다. [**글꼴 사용자 지정** 대화 상자](../../dlg/properties/font/index)의 **아래 목록에 기본 프린터 글꼴 포함** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.UsePrinterFont;
object.UsePrinterFont = b;
```

### \[VBScript\]

```vbscript
b = object.UsePrinterFont
object.UsePrinterFont = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Font.UsePrinterFont = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
