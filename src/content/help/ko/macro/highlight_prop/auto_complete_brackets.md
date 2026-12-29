# AutoCompleteBrackets 속성 (HighlightProp 개체)

여는 괄호나 따옴표를 입력할 때 닫는 괄호나 따옴표를 삽입할지 여부를 지정합니다. 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **괄호/따옴표 자동 완성** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.AutoCompleteBrackets;
object.AutoCompleteBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.AutoCompleteBrackets
object.AutoCompleteBrackets = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.AutoCompleteBrackets = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
