# Regex 개체

이 개체는 EmEditor의 정규식으로 문자열을 검색합니다. 이 개체를 가져오려면 [`editor.regex`](../editor/regex)를 사용합니다. [일치하는 문자열 수집 및 변경 (튜토리얼)](../tutorial/tutorial_matches)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Engine`](engine) | 정규식 엔진의 종류를 설정하거나 검색합니다. |
| [`ExFlags`](ex_flags) | 확장 검색 플래그를 설정하거나 검색합니다. |
| [`Flags`](flags) | 검색 플래그를 설정하거나 검색합니다. |
| [`Fuzzy`](fuzzy) | 유사 일치 플래그를 설정하거나 검색합니다. |
| [`Global`](global) | `Find`가 마지막으로 일치한 위치부터 계속 검색할지, `Replace`가 일치하는 문자열을 모두 바꿀지를 설정하거나 검색합니다. 기본값은 false입니다. |
| [`IgnoreCase`](ignore_case) | 정규식이 대/소문자를 무시하는지 여부를 설정하거나 검색합니다. |
| [`match`](match) | 마지막 일치 항목의 Matches 컬렉션을 검색합니다. |
| [`OnlyWord`](only_word) | 정규식이 단어 단위로만 일치하는지 여부를 설정하거나 검색합니다. |
| [`Pattern`](pattern) | 정규식 패턴을 설정하거나 검색합니다. |
| [`SeparateCrLf`](separate_cr_lf) | 정규식이 CR과 LF를 별도로 취급하는지 여부를 설정하거나 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Find`](find) | 지정한 문자열에서 정규식을 검색하고, 일치 항목이 있으면 Matches 컬렉션을 반환합니다. |
| [`Replace`](replace) | 지정한 문자열에서 정규식을 검색하여 지정한 문자열로 바꿉니다. |
| [`Test`](test) | 문자열 전체가 정규식과 일치하는지 테스트합니다. |

## 예시

### \[JavaScript\]

다음 예시는 문서에 있는 모든 숫자를 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
strText = document.Text;
str = "";
while( m = re.Find( strText ) ) {
	str += m.Item( 0 ).Value + "\r\n";
}
alert( str );
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
engine
ex_flags
find
flags
fuzzy
global
ignore_case
match
only_word
pattern
replace
separate_cr_lf
test
```
