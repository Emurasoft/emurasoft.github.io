# Editor\_SplitColumn

현재 CSV 문서의 지정한 열을 분리합니다. 이 인라인 함수를 사용하거나 [EE\_SPLIT\_COLUMN](../message/ee_split_column) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_SplitColumn( HWND hwnd, UINT nType, UINT nFlags, int* anColumns, int nNumOfColumns, int nLimit, LPCWSTR pszSeparator, LPCWSTR pszLocale );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nType`

다음 값 중 하나를 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| COLUMN\_SPLIT\_TO\_COLUMNS | 지정한 열을 구분 기호로 분리하여 오른쪽 열에 넣습니다. |
| COLUMN\_SPLIT\_TO\_LINES | 지정한 열을 구분 기호로 분리하여 아래쪽 줄에 넣습니다. |
| COLUMN\_SPLIT\_TO\_NONE | 분리하지 않고, 지정한 열에서 분리된 문자열을 정렬하거나 중복을 제거합니다. `nFlags`에 SORT\_ENABLED 또는 SORT\_DELETE\_DUPLICATE를 지정해야 합니다. 그렇지 않으면 아무것도 변경되지 않습니다. 버전 20.2 이상에서 지원됩니다. |

`nFlags`

다음 값의 조합을 지정할 수 있습니다. 분리된 문자열을 정렬하려면 SORT\_ENABLED를 지정하고, 다른 플래그와 조합하여 정렬 동작을 지정합니다. 분리된 문자열 중 중복을 제거하려면 SORT\_DELETE\_DUPLICATE를 지정해야 합니다.

| 값 | 의미 |
| --- | --- |
| NORM\_IGNORECASE | 대/소문자를 무시합니다. |
| NORM\_IGNOREKANATYPE | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| NORM\_IGNORENONSPACE | 공간을 차지하지 않는 문자(결합 문자)를 무시합니다. |
| NORM\_IGNORESYMBOLS | 기호를 무시합니다. |
| NORM\_IGNOREWIDTH | 반각 문자와 전각 문자의 차이를 무시합니다. |
| SORT\_ASCEND | 오름차순으로 정렬합니다. 이 플래그를 지정하지 않으면 내림차순으로 정렬합니다. |
| SORT\_BINARY\_COMPARISON | 빠른 이진 비교를 사용하여 정렬합니다. 로캘 정보는 무시됩니다. |
| SORT\_DATE | 날짜와 시간을 정렬합니다. |
| SORT\_DELETE\_DUPLICATE | 분리된 문자열 중 중복을 제거합니다. |
| SORT\_DIGITSASNUMBERS | 알파벳 순으로 정렬할 때에도 숫자를 수치로 정렬합니다. |
| SORT\_ENABLED | 분리된 문자열을 정렬합니다. |
| SORT\_IGNORE\_PREFIX | 오름차순 정렬 또는 내림차순 정렬 명령을 사용할 때 앞에 있는 숫자가 아닌 문자를 무시합니다. |
| SORT\_IPV4 | IPv4 주소를 정렬합니다. |
| SORT\_IPV6 | IPv6 주소를 정렬합니다. |
| SORT\_LENGTH | 문자 수로 문자열을 정렬합니다. |
| SORT\_LENGTH\_VIEW | 최단길이부터 최장길이로 정렬 또는 최장길이부터 최단길이로 정렬 명령을 사용할 때 전각 문자를 2문자로 취급합니다. |
| SORT\_NUM | 숫자를 정렬합니다. |
| SORT\_GROUP\_IDENTICAL | 출현 빈도로 정렬할 때 동일한 문자열을 그룹으로 묶습니다. SORT\_OCCURRENCE와 함께 지정해야 합니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_RANDOM | 무작위로 정렬합니다. |
| SORT\_REVERSE | 역순으로 정렬합니다. |
| SORT\_STABLE | 안정적 정렬을 사용합니다. 안정적 정렬은 레코드의 상대적인 순서를 유지합니다. 안정적 정렬은 일반적으로 더 느립니다. |
| SORT\_STRINGSORT | 문장 부호를 기호와 같게 취급합니다. |
| SORT\_TEXT | 텍스트를 정렬합니다. |
| SORT\_WORDS | 단어 수로 문자열을 정렬합니다. |
| SPLIT\_DONT\_DISCARD\_EXTRA | `nLimit`가 0이 아닐 때 초과로 분리된 문자열을 버리지 않습니다. 버전 22.1 이상에서 지원됩니다. |

`anColumns`

0부터 시작하는 열 인덱스를 오름차순으로 포함하는 정수 배열을 지정합니다.

`nNumOfColumns`

`anColumns`에 지정한 열의 수를 지정합니다.

`nLimit`

셀당 최대 분리 개수를 지정합니다. 0을 지정하면 분리 개수는 제한되지 않습니다.

`pszSeparator`

열을 분리할 때 구분 기호로 사용할 문자열을 지정합니다. 이 문자열은 비어 있으면 안 됩니다.

`pszLocale`

정렬에 사용할 로캘을 지정합니다. 비어 있으면 사용자 지정 대화 상자에서 지정한 로캘이 사용됩니다.

## 반환 값

실패하면 반환 값은 음수입니다.

빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 CSV 문서의 첫 번째 열을 공백을 기준으로 여러 열로 분리합니다. 열 번호는 0부터 시작합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int aColumns[] = { 0 };
	Editor_SplitColumn( hwndView, COLUMN_SPLIT_TO_COLUMNS, 0, aColumns, _countof( aColumns ), 0, L" ", L"" );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 19.9 이상에서 지원됩니다.
