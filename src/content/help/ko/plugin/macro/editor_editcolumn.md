# Editor\_EditColumn

현재 CSV 문서의 지정한 열을 이동, 복사, 삭제, 결합 또는 선택합니다. 이 인라인 함수를 사용하거나 [EE\_EDIT\_COLUMN](../message/ee_edit_column) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_EditColumn( HWND hwnd, UINT nFlags, int iColumnFrom1, int iColumnFrom2, int iColumnTo, LPCWSTR pszInsert, UINT nCombineFlags = 0, LPCWSTR pszLocale = NULL );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값 중 하나를 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| COLUMN\_MOVE | `iColumnFrom1`부터 `iColumnFrom2`까지의 열을 `iColumnTo` 앞으로 이동합니다. |
| COLUMN\_COPY | `iColumnFrom1`부터 `iColumnFrom2`까지의 열을 `iColumnTo` 앞으로 복사합니다. |
| COLUMN\_CONCAT | `iColumnFrom1`부터 `iColumnFrom2`까지의 열을 연결하며, 필요에 따라 `pszInsert`를 구분 기호로 사용합니다. |
| COLUMN\_COALESCE | `iColumnFrom1`부터 `iColumnFrom2`까지의 열을 비어 있지 않은 첫 번째 값을 사용하여 하나의 열로 결합합니다. |
| COLUMN\_DELETE | `iColumnFrom1`부터 `iColumnFrom2`까지의 열을 삭제합니다. 버전 21.0 이상에서 지원됩니다. |
| COLUMN\_SELECT | `iColumnFrom1`부터 `iColumnFrom2`까지의 열을 선택합니다. 버전 21.0 이상에서 지원됩니다. |
| COLUMN\_SELECT\_NO\_HEADINGS | 머리글을 제외하고 `iColumnFrom1`부터 `iColumnFrom2`까지의 열을 선택합니다. 버전 21.0 이상에서 지원됩니다. |

`iColumnFrom1`

메시지를 적용할 첫 번째 열을 지정합니다. 이 함수의 열 인덱스는 1부터 시작합니다.

`iColumnFrom2`

메시지를 적용할 마지막 열을 지정합니다.

`iColumnTo`

COLUMN\_MOVE 또는 COLUMN\_COPY를 지정한 경우, 지정한 열을 어느 열 앞으로 이동하거나 복사할지 지정합니다. 이 필드는 COLUMN\_MOVE 또는 COLUMN\_COPY를 지정한 경우에만 사용됩니다. 열을 마지막 열 뒤로 이동하거나 복사하려면 열의 수 + 1을 지정하십시오.

`pszInsert`

열을 연결할 때 구분 기호로 사용할 문자열을 지정합니다. 이 필드는 COLUMN\_CONCAT을 지정한 경우에만 사용됩니다.

`nCombineFlags`

다음 값의 조합을 지정할 수 있습니다. 문자열을 정렬하려면 SORT\_ENABLED를 지정하고, 다른 플래그와 조합하여 정렬 동작을 지정합니다. 중복 문자열을 제거하려면 SORT\_DELETE\_DUPLICATE를 지정해야 합니다. 이 매개 변수는 `nFlags` 매개 변수에 COLUMN\_CONCAT을 지정한 경우에만 사용됩니다. 이 매개 변수는 생략할 수 있습니다.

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
| SORT\_DELETE\_DUPLICATE | 중복 문자열을 제거합니다. |
| SORT\_DIGITSASNUMBERS | 알파벳 순으로 정렬할 때에도 숫자를 수치로 정렬합니다. |
| SORT\_ENABLED | 문자열을 정렬합니다. |
| SORT\_IGNORE\_PREFIX | 오름차순 정렬 또는 내림차순 정렬 명령을 사용할 때 앞에 있는 숫자가 아닌 문자를 무시합니다. |
| SORT\_IPV4 | IPv4 주소를 정렬합니다. |
| SORT\_IPV6 | IPv6 주소를 정렬합니다. |
| SORT\_LENGTH | 문자 수로 문자열을 정렬합니다. |
| SORT\_LENGTH\_VIEW | 최단길이부터 최장길이로 정렬 또는 최장길이부터 최단길이로 정렬 명령을 사용할 때 전각 문자를 2문자로 취급합니다. |
| SORT\_NUM | 숫자를 정렬합니다. |
| SORT\_GROUP\_IDENTICAL | 출현 빈도로 정렬할 때 동일한 문자열을 그룹으로 묶습니다. SORT\_OCCURRENCE와 함께 지정해야 합니다. 버전 19.8 이상에서 지원됩니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_RANDOM | 무작위로 정렬합니다. |
| SORT\_REMOVE\_EMPTY | 빈 문자열을 제거합니다. 버전 20.0 이상에서 지원됩니다. |
| SORT\_REVERSE | 역순으로 정렬합니다. |
| SORT\_STABLE | 안정적 정렬을 사용합니다. 안정적 정렬은 레코드의 상대적인 순서를 유지합니다. 안정적 정렬은 일반적으로 더 느립니다. |
| SORT\_STRINGSORT | 문장 부호를 기호와 같게 취급합니다. |
| SORT\_TEXT | 텍스트를 정렬합니다. |
| SORT\_WORDS | 단어 수로 문자열을 정렬합니다. |

`pszLocale`

정렬에 사용할 로캘을 지정합니다. 비어 있거나 생략하면 사용자 지정 대화 상자에서 지정한 로캘이 사용됩니다.

## 반환 값

반환 값은 HRESULT입니다. 메시지가 성공하면 S\_OK (0), 열을 이동하거나 복사하지 않았으면(예: `iColumnTo`가 범위 안에 있는 경우) S\_FALSE (1), 실패하면 오류 값입니다.

빠른 보기 모드에서는 편집을 사용하도록 설정했거나 작업이 열을 선택하는 것인 경우를 제외하고 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 CSV 문서의 세 번째 열을 첫 번째 열 앞으로 이동합니다. 대부분의 다른 함수와 달리 열 번호는 1부터 시작합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_EditColumn( hwndView, COLUMN_MOVE, 3, 3, 1, NULL );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 19.7 이상에서 지원됩니다.
