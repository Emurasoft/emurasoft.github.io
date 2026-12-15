# Editor\_FindRegex

문자열에서 정규식을 검색합니다. 이 인라인 함수를 사용하거나 [EE\_FIND\_REGEX](../message/ee_find_regex) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO_EX* pFindRegexInfo );
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO* pFindRegexInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pFindRegexInfo`

[FIND\_REGEX\_INFO\_EX 구조체](../structure/find_regex_info_ex) 또는 [FIND\_REGEX\_INFO 구조체](../structure/find_regex_info)에 대한 포인터입니다.

## 반환 값

지정한 정규식과 일치하는 문자열을 찾으면 반환 값은 TRUE입니다. 지정한 정규식을 찾지 못하면 반환 값은 FALSE입니다. 정규식에 구문 오류가 있거나 다른 심각한 오류가 발생하면 반환 값은 -1입니다.

## 버전

버전 6.00 이상에서 지원됩니다.
