# DisplayProp 개체

이 개체에는 **구성 속성**의 [**디스플레이** 페이지](../../dlg/properties/display/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Display`](../config/display) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CharacterSpace`](character_space) | 구성 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)에 있는 **문자 간격** 텍스트 상자에 해당합니다. |
| [`ColorList`](color_list) | 색 목록의 [`DisplayList` 컬렉션](../display_list/index)을 검색합니다. |
| [`LineSpace`](line_space) | 구성 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)에 있는 **줄 간격** 텍스트 상자에 해당합니다. |
| [`QuoteMarks`](quote_marks) | 구성 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)에 있는 **따옴표** 텍스트 상자에 해당합니다. |
| [`SearchColors`](search_colors) | 구성 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)에 있는 **검색 색상** 텍스트 상자에 해당합니다. |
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
