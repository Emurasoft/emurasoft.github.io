# Editor\_MatchRegex

문자열이 지정한 정규식과 일치하는지 확인합니다. 이 인라인 함수를 사용하거나 [EE\_MATCH\_REGEX](../message/ee_match_regex) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO_EX* pMatchRegexInfo );
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO* pMatchRegexInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pMatchRegexInfo`

[MATCH\_REGEX\_INFO\_EX 구조체](../structure/match_regex_info_ex) 또는 [MATCH\_REGEX\_INFO 구조체](../structure/match_regex_info)에 대한 포인터입니다.

## 반환 값

문자열이 지정한 정규식과 일치하면 반환 값은 TRUE입니다. 일치하지 않으면 반환 값은 FALSE입니다. 정규식에 구문 오류가 있거나 다른 심각한 오류가 발생하면 반환 값은 -1입니다.

## 버전

버전 6.00 이상에서 지원됩니다.
