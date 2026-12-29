# MarginQuote 속성 (GeneralProp 개체)

인용된 줄을 바꿀 길이를 바이트 단위로 지정합니다. [`WrapMode`](wrap_mode) 속성이 eeWrapByChar일 때만 사용됩니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **따옴표 붙은 줄 여백** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.MarginQuote;
object.MarginQuote = n;
```

### \[VBScript\]

```vbscript
n = object.MarginQuote
object.MarginQuote = n
```

## 매개 변수

`n`

여백을 10부터 32767까지 지정합니다. 이 범위를 벗어난 값을 지정하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.MarginQuote = 78;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
