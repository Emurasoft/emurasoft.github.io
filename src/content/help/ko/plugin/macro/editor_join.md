# Editor\_Join

키 열을 지정하여 JOIN 연산과 비슷한 방법으로 두 CSV 문서를 결합하고 새 문서를 만듭니다. 이 인라인 함수를 사용하거나 [EE\_JOIN](../message/ee_join) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_Join( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszColumn1, LPCWSTR pszDocument2, LPCWSTR pszColumn2, LPCWSTR pszSelect, LPCWSTR pszSeparator, int nLimit, int* piDocument3 );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | 첫 번째 문서의 지정한 열에 고유 키가 포함되어 있습니다. |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | 두 번째 문서의 지정한 열에 고유 키가 포함되어 있습니다. |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | 첫 번째 문서의 모든 줄을 출력에 포함합니다. 첫 번째 문서의 줄에 일치하는 항목이 없으면 출력 문서에 빈 셀이 포함됩니다. |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | 두 번째 문서의 모든 줄을 출력에 포함합니다. 두 번째 문서의 줄에 일치하는 항목이 없으면 출력 문서에 빈 셀이 포함됩니다. |
| JOIN\_FLAG\_MATCH\_CASE | 대/소문자를 구분합니다. |
| JOIN\_FLAG\_SIMPLE\_JOIN | 키를 비교하지 않고 두 문서를 병합합니다. 이 값을 지정하면 `pszColumn1` 및 `pszColumn2` 매개 변수는 무시됩니다. |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | 첫 번째 문서의 머리글을 무시하여, 첫 번째 문서의 머리글이 병합된 문서에 유지되도록 합니다. |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | 두 번째 문서의 머리글을 무시합니다. |
| JOIN\_FLAG\_CONTAIN | Key1이 Key2를 포함합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_START\_WITH | Key1이 Key2로 시작합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_END\_WITH | Key1이 Key2로 끝납니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | 분리된 두 문자열이 일치합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1이 분리된 Key2와 일치합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_FUZZY | 유사 일치를 사용합니다. 이 플래그는 JOIN\_FLAG\_END\_WITH, JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE과 함께 지정할 수 없습니다. 이 플래그를 지정하면 처리가 느려집니다. 버전 22.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_SWAP | JOIN\_FLAG\_CONTAIN, JOIN\_FLAG\_START\_WITH, JOIN\_FLAG\_END\_WITH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE도 지정한 경우 Key1과 Key2를 서로 바꿉니다. 이때 \_1로 끝나는 플래그는 두 번째 문서에 적용되고, \_2로 끝나는 플래그는 첫 번째 문서에 적용됩니다. 버전 20.0 이상에서 지원됩니다. |

JOIN\_FLAG\_SIMPLE\_JOIN, JOIN\_FLAG\_CONTAIN, JOIN\_FLAG\_START\_WITH, JOIN\_FLAG\_END\_WITH, JOIN\_FLAG\_MATCH\_SPLIT\_BOTH, JOIN\_FLAG\_MATCH\_SPLIT\_ONE은 서로 조합할 수 없습니다. 이 중 어느 것도 지정하지 않으면 키 전체가 일치해야 합니다.

`pszDocument1`

첫 번째 문서를 식별하는 문자열을 지정합니다. 이 값은 파일 이름, 전체 경로를 포함한 파일 이름 또는 콜론(:) 뒤에 현재 그룹에서의 1부터 시작하는 문서 인덱스를 붙인 값일 수 있습니다. 예: "filename.csv", "C:\\data\\filename.csv" 또는 ":2". 빈 문자열이면 활성 문서가 사용됩니다.

`pszColumn1`

첫 번째 문서의 키 열을 식별하는 문자열을 지정합니다. 이 값은 열의 첫 줄이거나 콜론(:) 뒤에 1부터 시작하는 열 인덱스를 붙인 값일 수 있습니다. 예: "first\_name" 또는 ":5".

`pszDocument2`

두 번째 문서를 식별하는 문자열을 지정합니다. 이 값의 형식은 pszDocument1과 같습니다.

`pszColumn2`

두 번째 문서의 키 열을 식별하는 문자열을 지정합니다. 이 값의 형식은 pszColumn1과 같습니다.

`pszSelect`

출력 문서에 포함할 열을 선택하는 문자열을 지정합니다. 예: "file1.csv>column1,file2.csv>column2". 이전 열과 연결하려면 ',' 대신 '+'를 사용하고, 비어 있지 않은 첫 번째 값을 사용하려면 '\|'를 사용하십시오. 열은 콜론(:) 뒤에 1부터 시작하는 인덱스를 붙인 값이나 범위로도 지정할 수 있습니다. 예: ":1>:2" 또는 "file1.csv>1-3". 빈 문자열이면 두 문서의 모든 열이 포함됩니다. NULL은 지정할 수 없습니다.

`pszSeparator`

셀을 분할할 때 구분 기호로 사용할 문자열을 지정합니다. JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE을 지정하지 않으면 이 매개 변수는 무시됩니다.

`nLimit`

셀당 최대 분할 수를 지정합니다. 0을 지정하면 분할 수는 제한되지 않습니다. JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE을 지정하지 않으면 이 매개 변수는 무시됩니다.

`piDocument3`

함수가 반환될 때 이 필드에 출력 문서의 0부터 시작하는 인덱스가 채워집니다. NULL이면 이 필드는 무시됩니다.

## 반환 값

반환 값은 새 문서의 줄 수입니다. 오류가 발생하면 반환 값은 음수 값이며, 다음 값 중 하나일 수 있습니다:

| 값 | 의미 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 첫 번째 문서를 찾을 수 없습니다. |
| E\_DOCUMENT\_2\_NOT\_FOUND | 두 번째 문서를 찾을 수 없습니다. |
| E\_COLUMN\_1\_NOT\_FOUND | 첫 번째 열을 찾을 수 없습니다. |
| E\_COLUMN\_2\_NOT\_FOUND | 두 번째 열을 찾을 수 없습니다. |
| E\_SELECT\_SYNTAX | 선택 문자열에 구문 오류가 있습니다. |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 선택 문자열에 지정한 문서를 찾을 수 없습니다. |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 선택 문자열에 지정한 열을 찾을 수 없습니다. |
| E\_DIFFERENT\_CSV\_MODE | CSV 모드가 다릅니다. |
| E\_NOT\_MDI | 탭을 사용하도록 설정해야 합니다. |
| E\_FILTER\_NOT\_SUPPORTED | 문서 중 하나에 필터가 적용되어 있습니다. |
| E\_INVALIDARG | 플래그의 조합이 올바르지 않습니다. |
| E\_WRITE\_TEMP\_FILE | 임시 파일 쓰기 오류입니다. |
| E\_ABORT | 사용자가 중단했습니다. |
| E\_FAIL | 지정되지 않은 오류입니다. |

## 예시

다음 예시는 창의 처음 두 문서를 첫 번째 열을 기준으로 조인합니다. 탭이 사용하도록 설정되어 있어야 합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int iDocument3 = 0;
	const int nLines = Editor_Join( hwndView, DEF_JOIN_FLAG | JOIN_FLAG_INCLUDE_ALL_1, L":1", L":1", L":2", L":1", L":1>:1,:1>:2,:2>:2", L"", 0, &iDocument3 );
	WCHAR sz[80];
	swprintf_s( sz, L"Result: %d", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 14.8 이상에서 지원됩니다.
