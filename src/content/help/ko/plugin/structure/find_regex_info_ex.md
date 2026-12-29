# FIND\_REGEX\_INFO\_EX

[Editor\_FindRegex 인라인 함수](../macro/editor_findregex)( [EE\_FIND\_REGEX 메시지](../message/ee_find_regex))에서 사용됩니다.

```cpp
typedef struct _FIND_REGEX_INFO_EX {
	size_t cbSize; // sizeof( FIND_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
	LPCWSTR pszStartAt;
	UINT nBackRefResult;
	UINT nBackRefBuf;
	BACK_REF BackRef[MAX_BACK_REF];
} FIND_REGEX_INFO_EX;
```

## 멤버

`cbSize`

\[in\] 이 데이터 구조체의 크기(바이트 단위)입니다. EE\_FIND\_REGEX 메시지를 보내기 전에 이 멤버를 sizeof( FIND\_REGEX\_INFO\_EX )로 설정하십시오.

`nFlags`

\[in\] 다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_FUZZY | 이 특수 플래그는 유사 일치를 사용하며 정규식을 사용하지 않습니다. 유사 일치는 정규식과 함께 사용할 수 없습니다. FLAG\_FIND\_REGEX\_BOOST, FLAG\_FIND\_REGEX\_ONIGMO, FLAG\_FIND\_REGEX\_ONIGMO\_PERL 또는 FLAG\_FIND\_SEPARATE\_CRLF와 함께 사용할 수 없습니다. 버전 22.0 이상에서 지원됩니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_REGEX\_BOOST | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO | 정규식 엔진으로 Onigmo를 사용하며, Ruby 구문을 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 정규식 엔진으로 Onigmo를 사용하며, Perl 구문을 사용합니다. 버전 24.4 이상에서 지원됩니다. |
| FLAG\_FIND\_SEPARATE\_CRLF | CR과 LF를 별도로 취급합니다. |

`pszRegex`

\[in\] 검색할 정규식을 지정합니다.

`pszText`

\[in\] 검색 대상 문자열을 지정합니다.

`ppszStart`

\[out\] 정규식이 일치하는 문자열의 시작을 가리키는 포인터입니다. FLAG\_FIND\_FUZZY를 지정하면 이 포인터는 설정되지 않습니다. 대신 BackRef\[0\]을 사용하십시오.

`ppszEnd`

\[out\] 정규식이 일치하는 문자열의 끝을 가리키는 포인터입니다. FLAG\_FIND\_FUZZY를 지정하면 이 포인터는 설정되지 않습니다. 대신 BackRef\[0\]을 사용하십시오.

`ppszNext`

\[out\] 필요한 경우 다음 정규식 검색을 시작해야 하는 문자열 위치를 가리키는 포인터입니다.

`pszReplace`

\[in\] 바꾸기 식을 지정합니다.

`pszResult`

\[out\] 일치하는 부분에 대해 바꾸기 식으로 만든 문자열을 받을 버퍼에 대한 포인터를 지정합니다. `pszText`의 나머지 부분은 포함되지 않습니다. 일치하는 항목이 없으면 버퍼는 변경되지 않습니다. `pszReplace`가 NULL이거나 `cchResult`가 0이면 이 필드는 사용되지 않습니다.

`cchResult`

\[in\] 버퍼의 크기를 문자 단위로 지정합니다. 버퍼는 전체 문자열과 종료 NULL 문자가 들어갈 만큼 커야 합니다. 문자열은 잘리지 않습니다.

`pszStartAt`

\[in\] 검색을 시작할 위치를 지정합니다. NULL이면 문자열(pszText)의 처음부터 검색합니다.

`nBackRefResult`

\[out\] `BackRef` 필드에 저장된 요소의 수를 반환합니다. 이 수에는 일치하는 문자열 전체를 나타내는 BackRef\[0\]도 포함됩니다. 일치에 참여하지 않은 그룹이 있으면 그 그룹과 그 뒤의 그룹은 반환되지 않습니다. 이 필드는 문자열을 찾은 경우에만 설정됩니다.

`nBackRefBuf`

\[in\] `BackRef` 필드에 받을 요소의 최대 개수를 MAX\_BACK\_REF 이하로 지정합니다. 역참조를 받을 필요가 없으면 0을 지정합니다.

`BackRef`

\[out\] 역참조를 반환합니다. 예를 들어 BackRef\[0\] = \\0, BackRef\[1\] = \\1, BackRef\[2\] = \\2, ..., BackRef\[1000\] = \\k<1000>입니다. 각 요소는 BACK\_REF 구조체입니다.

```cpp
typedef struct _BACK_REF {
	UINT cchBegin;
	UINT cchEnd;
} BACK_REF;
```

`cchBegin`은 역참조 시작 위치의 `pszText` 시작부터의 오프셋(문자 단위)이고, `cchEnd`는 끝 위치의 오프셋입니다.

## 버전

버전 15.7 이상에서 지원됩니다. 단, `pszStartAt`, `nBackRefResult`, `nBackRefBuf`, `BackRef` 필드는 버전 15.9에서 추가되었습니다.
