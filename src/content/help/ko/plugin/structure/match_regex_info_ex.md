# MATCH\_REGEX\_INFO\_EX

[Editor\_MatchRegex 인라인 함수](../macro/editor_matchregex)( [EE\_MATCH\_REGEX 메시지](../message/ee_match_regex))에서 사용됩니다.

```cpp
typedef struct _MATCH_REGEX_INFO_EX {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO_EX;
```

## 멤버

`cbSize`

\[in\] 이 데이터 구조체의 크기(바이트 단위)입니다. EE\_MATCH\_REGEX 메시지를 보내기 전에 이 멤버를 sizeof( MATCH\_REGEX\_INFO\_EX )로 설정하십시오.

`nFlags`

\[in\] 다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_FUZZY | 이 특수 플래그는 유사 일치를 사용하며 정규식을 사용하지 않습니다. 유사 일치는 정규식과 함께 사용할 수 없습니다. FLAG\_FIND\_REGEX\_BOOST, FLAG\_FIND\_REGEX\_ONIGMO, FLAG\_FIND\_REGEX\_ONIGMO\_PERL 또는 FLAG\_FIND\_SEPARATE\_CRLF와 함께 사용할 수 없습니다. 버전 22.0 이상에서 지원됩니다. |
| FLAG\_FIND\_REGEX\_BOOST | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO | 정규식 엔진으로 Onigmo를 사용하며, Ruby 구문을 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 정규식 엔진으로 Onigmo를 사용하며, Perl 구문을 사용합니다. 버전 24.4 이상에서 지원됩니다. |
| FLAG\_FIND\_SEPARATE\_CRLF | CR과 LF를 별도로 취급합니다. |

`pszRegex`

\[in\] 문자열 전체가 일치해야 하는 정규식을 지정합니다.

`pszText`

\[in\] 정규식과 비교할 문자열을 지정합니다.

`pszReplace`

\[in\] 바꾸기 식을 지정합니다.

`pszResult`

\[out\] 일치하는 부분에 대해 바꾸기 식으로 만든 문자열을 받을 버퍼에 대한 포인터를 지정합니다. `pszText`의 나머지 부분은 포함되지 않습니다. 일치하는 항목이 없으면 버퍼는 변경되지 않습니다. `pszReplace`가 NULL이거나 `cchResult`가 0이면 이 필드는 사용되지 않습니다.

`cchResult`

\[in\] 버퍼의 크기를 문자 단위로 지정합니다. 버퍼는 전체 문자열과 종료 NULL 문자가 들어갈 만큼 커야 합니다. 문자열은 잘리지 않습니다.

## 버전

버전 15.7 이상에서 지원됩니다.
