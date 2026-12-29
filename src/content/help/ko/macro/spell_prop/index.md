# SpellProp 개체

이 개체에는 **구성 속성**의 [**맞춤법** 페이지](../../dlg/properties/spell/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Spell`](../config/spell) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CamelCase`](camelcase) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **CamelCase 지원** 체크 박스에 해당합니다. |
| [`Comment`](comment) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **주석** 체크 박스에 해당합니다. |
| [`DoubleQuotes`](doublequotes) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **큰따옴표로 묶인 문자열** 체크 박스에 해당합니다. |
| [`Enabled`](enabled) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **맞춤법 확인** 체크 박스에 해당합니다. |
| [`Highlight`](highlight) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **강조 표시된 텍스트** 체크 박스에 해당합니다. |
| [`Hyperlink`](hyperlink) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **하이퍼링크** 체크 박스에 해당합니다. |
| [`InTag`](intag) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **태그** 체크 박스에 해당합니다. |
| [`Quote`](quote) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **인용된 줄** 체크 박스에 해당합니다. |
| [`Rest`](rest) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **지정되지 않은 텍스트** 체크 박스에 해당합니다. |
| [`Script`](script) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **스크립트** 체크 박스에 해당합니다. |
| [`SingleQuotes`](singlequotes) | 구성 속성의 [**맞춤법** 페이지](../../dlg/properties/spell/index)에 있는 **작은따옴표로 묶인 문자열** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 주석에서만 맞춤법을 검사하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 10.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
camelcase
comment
doublequotes
enabled
highlight
hyperlink
intag
quote
rest
script
singlequotes
```
