# HighlightMatchingBrackets 속성 (HighlightProp 개체)

커서가 괄호 위치에 있을 때 짝이 되는 괄호를 강조 표시할지 여부를 지정합니다. 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **일치하는 괄호 강조** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.HighlightMatchingBrackets;
object.HighlightMatchingBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingBrackets
object.HighlightMatchingBrackets = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingBrackets = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
