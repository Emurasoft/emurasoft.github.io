# EE\_MATCH\_REGEX

문자열이 지정한 정규식과 일치하는지 확인합니다. 이 메시지를 명시적으로 보내거나 [Editor\_MatchRegex](../macro/editor_matchregex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_MATCH_REGEX
wParam = 0;
lParam = (LPARAM) (MATCH_REGEX_INFO_EX*) pMatchRegexInfo;
```

## 매개 변수

`pMatchRegexInfo`

[MATCH\_REGEX\_INFO\_EX 구조체](../structure/match_regex_info_ex) 또는 [MATCH\_REGEX\_INFO 구조체](../structure/match_regex_info)에 대한 포인터입니다.

## 반환 값

문자열 전체가 지정한 정규식과 일치하면 반환 값은 TRUE입니다. 문자열의 일부만 일치하거나 문자열이 일치하지 않으면 반환 값은 FALSE입니다. 정규식에 구문 오류가 있거나 다른 심각한 오류가 발생하면 반환 값은 음수입니다.

## 버전

버전 6.00 이상에서 지원됩니다.
