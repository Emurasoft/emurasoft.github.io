# DisplayProp 개체

이 개체에는 **구성 속성**의 [**디스플레이** 페이지](../../dlg/properties/display/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Display`](../config/display) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CharacterSpace`](character_space) | 문자 사이의 간격을 픽셀 단위로 지정합니다. |
| [`ColorList`](color_list) | 색 목록의 [`DisplayList` 컬렉션](../display_list/index)을 검색합니다. |
| [`LineSpace`](line_space) | 줄 사이의 간격을 한 줄 높이의 1/10 단위로 지정합니다. |
| [`QuoteMarks`](quote_marks) | 전자 메일의 >와 같이 인용된 줄의 시작을 나타내는 문자를 지정합니다. |
| [`SearchColors`](search_colors) | 최근에 검색한 문자열 중 몇 개를 서로 다른 색으로 강조 표시할지 지정합니다. |
| [`SearchList`](search_list) | 검색 색 목록의 [`DisplayList` 컬렉션](../display_list/index)을 검색합니다. |

## 예시

### \[JavaScript\]

다음 예시는 줄 간격을 변경합니다.

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 4;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
character_space
color_list
line_space
quote_marks
search_colors
search_list
```
