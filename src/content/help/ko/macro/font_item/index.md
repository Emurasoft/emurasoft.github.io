# FontItem 개체

이 개체는 일본어와 같은 글꼴 범주 중 하나의 글꼴입니다. 이 개체를 가져오려면 [`FontList` 컬렉션](../font_list/index)을 사용합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Bold`](bold) | 글꼴을 굵게 표시할지 여부를 지정합니다. |
| [`Italic`](italic) | 글꼴을 기울임꼴로 표시할지 여부를 지정합니다. |
| [`Name`](name) | "Consolas"와 같은 글꼴의 이름을 지정합니다. |
| [`Script`](script) | 글꼴의 문자 집합을 지정합니다. |
| [`Size`](size) | 글꼴 크기를 포인트 단위로 지정합니다. 10.5와 같이 0.5포인트 단위도 사용할 수 있습니다. |

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 일반 글꼴의 이름과 크기를 표시합니다.

```javascript
ft = document.Config.Font.DisplayList.Item( eeFontNormal );
alert( ft.Name + ", " + ft.Size );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
bold
italic
name
script
size
```
