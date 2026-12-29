# TagBegin 속성 (HighlightProp 개체)

태그를 시작하는 문자를 지정합니다. 구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **태그 시작** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
str = object.TagBegin;
object.TagBegin = str;
```

### \[VBScript\]

```vbscript
str = object.TagBegin
object.TagBegin = str
```

## 참고

문자열의 첫 번째 문자만 사용됩니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.TagBegin = "<";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
