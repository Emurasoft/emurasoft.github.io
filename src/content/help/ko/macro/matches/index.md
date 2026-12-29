# Matches 컬렉션

Matches 컬렉션은 정규식 검색 결과에 대한 [Match 개체](../match/index)의 컬렉션을 제공합니다. 컬렉션의 첫 번째 항목은 일치한 전체 항목(역참조 0)이며, 그 뒤에 하위 일치 항목(역참조 1, 2, 3, ...)이 이어집니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 항목 수를 검색합니다. 항목은 일치하는 문자열 전체와 괄호로 묶은 각 부분입니다. |
| [`Item`](item) | 지정된 인덱스의 Match 개체를 검색합니다. Item(0)은 일치한 전체 항목(역참조 0)을 반환하고, Item(1)은 역참조 1을 반환합니다. |

## 예시

### \[JavaScript\]

다음 예시는 날짜를 연, 월, 일로 나눕니다.

```javascript
re = editor.regex;
re.Pattern = "(\\d+)-(\\d+)-(\\d+)";
m = re.Find( "2026-01-31" );
alert( "Year: " + m.Item( 1 ).Value + "\r\nMonth: " + m.Item( 2 ).Value + "\r\nDay: " + m.Item( 3 ).Value );
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
