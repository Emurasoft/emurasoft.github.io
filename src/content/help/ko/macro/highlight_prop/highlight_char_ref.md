# HighlightCharRef 속성 (HighlightProp 개체)

\&copy;와 같은 HTML 문자 참조를 활성 문자열로 사용할지 여부를 지정합니다. 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **활성 문자열** 목록 상자의 **HTML 문자 참조** 항목에 해당합니다. 이 속성은 유니버설 문자 이름(UCN)에는 영향을 주지 않습니다.

### \[JavaScript\]

```javascript
b = object.HighlightCharRef;
object.HighlightCharRef = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightCharRef
object.HighlightCharRef = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.HighlightCharRef = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 11.00 이상에서 지원됩니다.
