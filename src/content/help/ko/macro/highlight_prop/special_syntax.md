# SpecialSyntax 속성 (HighlightProp 개체)

HTML, Markdown과 같은 특수 구문을 지정합니다. 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **특수 구문** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.SpecialSyntax;
object.SpecialSyntax = n;
```

### \[VBScript\]

```vbscript
n = object.SpecialSyntax
object.SpecialSyntax = n
```

## 참고

값은 다음 중 하나입니다. 이 범위를 벗어난 값을 지정하면 오류가 발생합니다.

|  |  |
| --- | --- |
| 0 | (없음) |
| 1 | HTML |
| 2 | HTML-포함 |
| 3 | Markdown |

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.SpecialSyntax = 0;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
