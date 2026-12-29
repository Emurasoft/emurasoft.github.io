# HighlightItem 개체

이 개체는 강조 표시할 단어 중 하나입니다. 이 개체를 가져오려면 [`HighlightList` 컬렉션](../highlight_list/index)을 사용합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Case`](case) | 대/소문자가 일치하는 경우에만 단어를 강조 표시할지 여부를 지정합니다. |
| [`Color`](color) | 강조 표시의 색을 지정합니다. |
| [`InsideTag`](inside_tag) | 태그 안에 있는 경우에만 단어를 강조 표시할지 여부를 지정합니다. |
| [`Name`](name) | 강조 표시할 단어를 지정합니다. |
| [`RegExp`](reg_exp) | 단어를 정규식으로 취급할지 여부를 지정합니다. |
| [`RightAll`](right_all) | 단어부터 창의 오른쪽 가장자리까지 강조 표시할지 여부를 지정합니다. |
| [`RightSide`](right_side) | 단어부터 줄의 끝까지 강조 표시할지 여부를 지정합니다. |
| [`Word`](word) | 전체 단어가 일치하는 경우에만 단어를 강조 표시할지 여부를 지정합니다. |

## 예시

### \[JavaScript\]

다음 예시는 현재 구성에서 강조 표시하는 단어를 표시합니다.

```javascript
list = document.Config.Highlight.List;
str = "";
for( i = 1; i <= list.Count; i++ ) {
	str += list.Item( i ).Name + " ";
}
alert( str );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
case
color
inside_tag
name
reg_exp
right_all
right_side
word
```
