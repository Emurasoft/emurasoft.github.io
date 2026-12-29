# SpellProp 개체

이 개체에는 **구성 속성**의 [**맞춤법** 페이지](../../dlg/properties/spell/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Spell`](../config/spell) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CamelCase`](camelcase) | "colorList"와 같은 이름의 각 부분을 하나의 단어로 검사할지 여부를 지정합니다. |
| [`Comment`](comment) | 주석의 맞춤법을 검사할지 여부를 지정합니다. |
| [`DoubleQuotes`](doublequotes) | 큰따옴표로 묶인 문자열의 맞춤법을 검사할지 여부를 지정합니다. |
| [`Enabled`](enabled) | 입력하는 동안 맞춤법을 검사할지 여부를 지정합니다. |
| [`Highlight`](highlight) | 강조 표시된 단어의 맞춤법을 검사할지 여부를 지정합니다. |
| [`Hyperlink`](hyperlink) | 링크의 맞춤법을 검사할지 여부를 지정합니다. |
| [`InTag`](intag) | 태그 안에 있는 텍스트의 맞춤법을 검사할지 여부를 지정합니다. |
| [`Quote`](quote) | 인용된 줄의 맞춤법을 검사할지 여부를 지정합니다. |
| [`Rest`](rest) | 그 밖의 모든 텍스트의 맞춤법을 검사할지 여부를 지정합니다. |
| [`Script`](script) | 스크립트의 맞춤법을 검사할지 여부를 지정합니다. |
| [`SingleQuotes`](singlequotes) | 작은따옴표로 묶인 문자열의 맞춤법을 검사할지 여부를 지정합니다. |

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
