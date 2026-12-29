# QuoteSingle 속성 (HighlightProp 개체)

작은따옴표로 묶인 문자열을 강조 표시할지 여부를 지정합니다. 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **따옴표로 묶인 문자열** 그룹 상자 - **작은따옴표** \['...'\] 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.QuoteSingle;
object.QuoteSingle = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteSingle
object.QuoteSingle = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.QuoteSingle = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
