# FIND\_REGEX\_INFO

[Editor\_FindRegex 인라인 함수](../macro/editor_findregex)( [EE\_FIND\_REGEX 메시지](../message/ee_find_regex))에서 사용됩니다. 이 구조체는 더 이상 사용되지 않습니다. 새 플러그 인은 대신 [FIND\_REGEX\_INFO\_EX 구조체](find_regex_info_ex)를 사용해야 합니다.

```cpp
typedef struct _FIND_REGEX_INFO {
	size_t cbSize; // sizeof( FIND_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace; // new v9
	LPWSTR pszResult; // new v9
	UINT cchResult; // new v9
} FIND_REGEX_INFO;
```

## 멤버

`cbSize`

\[in\] 이 데이터 구조체의 크기(바이트 단위)입니다. EE\_FIND\_REGEX 메시지를 보내기 전에 이 멤버를 sizeof( FIND\_REGEX\_INFO )로 설정하십시오.

`nFlags`

\[in\] 다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |

멤버를 설정하기 전에 `= { 0 }` 등을 사용하여 구조체를 0으로 초기화하십시오. 이 필드 뒤의 사용되지 않는 바이트는 0이어야 합니다.

`pszRegex`

\[in\] 검색할 정규식을 지정합니다.

`pszText`

\[in\] 검색 대상 문자열을 지정합니다.

`ppszStart`

\[out\] 정규식이 일치하는 문자열의 시작을 가리키는 포인터입니다.

`ppszEnd`

\[out\] 정규식이 일치하는 문자열의 끝을 가리키는 포인터입니다.

`ppszNext`

\[out\] 필요한 경우 다음 정규식 검색을 시작해야 하는 문자열 위치를 가리키는 포인터입니다.

`pszReplace`

\[in\] 바꾸기 식을 지정합니다.

`pszResult`

\[out\] 일치하는 부분에 대해 바꾸기 식으로 만든 문자열을 받을 버퍼에 대한 포인터를 지정합니다. `pszText`의 나머지 부분은 포함되지 않습니다. 일치하는 항목이 없으면 버퍼는 변경되지 않습니다. `pszReplace`가 NULL이거나 `cchResult`가 0이면 이 필드는 사용되지 않습니다.

`cchResult`

\[in\] 버퍼의 크기를 문자 단위로 지정합니다. 버퍼는 전체 문자열과 종료 NULL 문자가 들어갈 만큼 커야 합니다. 문자열은 잘리지 않습니다.

## 버전

버전 6.00 이상에서 지원됩니다. 단, `pszReplace`, `pszResult`, `cchResult` 필드는 버전 9.00에서 추가되었습니다.
