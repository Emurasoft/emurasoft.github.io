# MATCH\_REGEX\_INFO

[Editor\_MatchRegex 인라인 함수](../macro/editor_matchregex)( [EE\_MATCH\_REGEX 메시지](../message/ee_match_regex))에서 사용됩니다. 이 구조체는 더 이상 사용되지 않습니다. 새 플러그 인은 대신 [MATCH\_REGEX\_INFO\_EX 구조체](match_regex_info_ex)를 사용해야 합니다.

```cpp
typedef struct _MATCH_REGEX_INFO {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO;
```

## 멤버

`cbSize`

\[in\] 이 데이터 구조체의 크기(바이트 단위)입니다. EE\_MATCH\_REGEX 메시지를 보내기 전에 이 멤버를 sizeof( MATCH\_REGEX\_INFO )로 설정하십시오.

`nFlags`

\[in\] 다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |

`pszRegex`

\[in\] 검색할 정규식을 지정합니다.

`pszText`

\[in\] 검색 대상 문자열을 지정합니다.

`pszReplace`

\[in\] 바꾸기 식을 지정합니다.

`pszResult`

\[out\] 바뀐 문자열을 받을 버퍼에 대한 포인터를 지정합니다.

`cchResult`

\[in\] 버퍼의 크기를 문자 단위로 지정합니다.

## 버전

버전 6.00 이상에서 지원됩니다. 단, `pszReplace`, `pszResult`, `cchResult` 필드는 버전 9.00에서 추가되었습니다.
