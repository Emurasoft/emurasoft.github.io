# Match 개체

이 개체는 정규식과 일치하는 문자열입니다. 이 개체를 가져오려면 [`Matches` 컬렉션](../matches/index)을 사용합니다. 이 컬렉션은 `Regex` 개체의 [`Find` 메서드](../regex/find)가 반환합니다. [일치하는 문자열 수집 및 변경 (튜토리얼)](../tutorial/tutorial_matches)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`FirstIndex`](first_index) | 일치 항목이 발견된 원래 문자열 내의 위치(0부터 시작)를 포함하는 읽기 전용 값입니다. |
| [`Length`](length) | 일치한 문자열의 전체 길이를 포함하는 읽기 전용 값입니다. |
| [`Value`](value) | 일치한 값 또는 텍스트를 포함하는 읽기 전용 값입니다. |

## 예시

### \[JavaScript\]

다음 예시는 문서의 첫 번째 숫자와 텍스트에서의 위치를 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.Text );
if( m ) {
	alert( m.Item( 0 ).Value + ", " + m.Item( 0 ).FirstIndex );
}
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
first_index
length
value
```
