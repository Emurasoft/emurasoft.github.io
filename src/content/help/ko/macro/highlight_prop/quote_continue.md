# QuoteContinue 속성 (HighlightProp 개체)

따옴표로 묶인 문자열이 다음 줄로 이어질 수 있게 할지 여부를 지정합니다. 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **따옴표로 묶인 문자열** 그룹 상자 - **다음 줄로 계속** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.QuoteContinue;
object.QuoteContinue = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteContinue
object.QuoteContinue = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.QuoteContinue = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
