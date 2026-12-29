# QuoteMarks 속성 (DisplayProp 개체)

전자 메일의 >와 같이 인용된 줄의 시작을 나타내는 문자를 지정합니다. 구성 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)에 있는 **따옴표** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.QuoteMarks;
object.QuoteMarks = s;
```

### \[VBScript\]

```vbscript
s = object.QuoteMarks
object.QuoteMarks = s
```

## 참고

문자열은 최대 39자까지 지정할 수 있습니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Display.QuoteMarks = ">|";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
