# Regex 개체

## 속성

|     |     |
| --- | --- |
| [`Engine`](engine) | 정규식 엔진의 종류를 설정하거나 검색합니다. |
| [`ExFlags`](ex_flags) | 확장 검색 플래그를 설정하거나 검색합니다. |
| [`Flags`](flags) | 검색 플래그를 설정하거나 검색합니다. |
| [`Fuzzy`](fuzzy) | 퍼지 일치 플래그를 설정하거나 검색합니다. |
| [`Global`](global) | 전역 플래그를 설정하거나 검색합니다. |
| [`IgnoreCase`](ignore_case) | 정규식이 대/소문자를 무시하는지 여부를 설정하거나 검색합니다. |
| [`match`](match) | 마지막 일치 항목의 Matches 컬렉션을 검색합니다. |
| [`OnlyWord`](only_word) | 정규식이 단어 단위로만 일치하는지 여부를 설정하거나 검색합니다. |
| [`Pattern`](pattern) | 정규식 패턴을 설정하거나 검색합니다. |
| [`SeparateCrLf`](separate_cr_lf) | 정규식이 CR과 LF를 별도로 취급하는지 여부를 설정하거나 검색합니다. |

## 메서드

|     |     |
| --- | --- |
| [`Find`](find) | 지정한 문자열에서 정규식을 검색하고, 일치 항목이 있으면 Matches 컬렉션을 반환합니다. |
| [`Replace`](replace) | 지정한 문자열에서 정규식을 검색하여 지정한 문자열로 바꿉니다. |
| [`Test`](test) | 정규식이 지정한 문자열과 일치하는지 테스트합니다. |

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
