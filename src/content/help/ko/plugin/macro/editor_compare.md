# Editor\_Compare

두 파일을 비교합니다. 이 인라인 함수를 사용하거나 [EE\_COMPARE](../message/ee_compare) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_Compare( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszDocument2, LPCWSTR pszResultFileName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| COMPARE\_GENERATE\_REPORT | 보고서 파일을 생성합니다. `pszResultFileName`에 파일 경로를 지정해야 합니다. 두 문서가 동일하면 보고서 파일은 만들어지지 않습니다. |
| COMPARE\_IGNORE\_CASE | 대/소문자를 무시합니다. |
| COMPARE\_IGNORE\_COMMENT | 구성에서 주석으로 표시되는 텍스트를 무시합니다. |
| COMPARE\_IGNORE\_CRLF | 개행 문자의 차이를 무시합니다. |
| COMPARE\_IGNORE\_EMBEDDED\_SPACE | 줄에서 공백이 아닌 첫 문자와 마지막 문자 사이의 공백을 무시합니다. |
| COMPARE\_IGNORE\_ENCODING | 인코딩의 차이를 무시합니다. |
| COMPARE\_IGNORE\_LEAD\_SPACE | 줄에서 공백이 아닌 첫 문자 앞의 공백을 무시합니다. |
| COMPARE\_IGNORE\_TRAIL\_SPACE | 줄에서 공백이 아닌 마지막 문자 뒤의 공백을 무시합니다. |
| COMPARE\_OPEN\_REPORT | 보고서 파일을 엽니다. COMPARE\_GENERATE\_REPORT도 지정해야 합니다. |
| COMPARE\_REPORT\_3\_COL | 3열 형식으로 보고서를 출력합니다. |
| COMPARE\_REPORT\_DIFF\_ONLY | 동일하지 않은 줄만 보고합니다. |
| COMPARE\_QUALITY\_1 | 가까운 줄을 검색하는 가장 빠른 방법입니다. |
| COMPARE\_QUALITY\_2 | 빠른 방법입니다. |
| COMPARE\_QUALITY\_3 | 중간 속도입니다. |
| COMPARE\_QUALITY\_4 | 더 정밀한 방법입니다. |
| COMPARE\_QUALITY\_5 | 파일 전체를 (일정한 한도까지) 검색하는 가장 정밀한 방법입니다. |
| COMPARE\_QUICK | 빠르게 비교하며, 차이점을 강조 표시하지 않습니다. 이 플래그는 COMPARE\_QUIET 외의 다른 옵션과 함께 지정할 수 없습니다. 줄 수가 다르면 반환 값은 E\_DIFF입니다. 버전 22.2.1 이상에서 지원됩니다. |
| COMPARE\_QUIET | 출력 메시지를 표시하지 않습니다. |
| COMPARE\_RESET | 비교 또는 스크롤링 동기화 모드를 재설정하고 비교 결과를 지웁니다. |
| COMPARE\_RESET\_AFTER | 비교와 보고서 생성이 끝난 후 비교 또는 스크롤링 동기화 모드를 재설정하고 비교 결과를 지웁니다. COMPARE\_GENERATE\_REPORT도 지정해야 합니다. |
| COMPARE\_RESTORE\_POS | 완료되면 창 위치를 복원합니다. |
| COMPARE\_SAVE\_OPTIONS | 지정한 옵션을 비교의 기본 옵션으로 저장합니다. |
| COMPARE\_SPLIT\_VERT | 창을 세로로 분할하여 문서를 표시합니다. 버전 21.7 이상에서 지원됩니다. |
| COMPARE\_SPLIT\_VIEW\_ONLY | 차이점을 강조 표시하지 않고 두 문서를 분할 창에 표시합니다. 버전 21.8 이상에서 지원됩니다. |
| COMPARE\_SWAP\_FILES | 두 문서의 왼쪽과 오른쪽 위치를 서로 바꿉니다. |
| COMPARE\_SWITCH\_NO\_WRAP | 줄 바꿈 안 함으로 전환합니다. |
| COMPARE\_SYNC\_CARET | 커서 위치를 동기화합니다. |
| COMPARE\_SYNC\_SCROLL\_HORZ | 가로 스크롤을 동기화합니다. |
| COMPARE\_SYNC\_SCROLL\_ONLY | 차이점을 강조 표시하지 않고 비교한 문서를 표시합니다. |
| COMPARE\_SYNC\_SCROLL\_VERT | 세로 스크롤을 동기화합니다. |
| COMPARE\_TILE\_HORZ | 문서를 가로로 바둑판식으로 배열합니다. |
| COMPARE\_TILE\_VERT | 문서를 세로로 바둑판식으로 배열합니다. |

`pszDocument1`

첫 번째 문서를 식별하는 문자열을 지정합니다. 이 값은 파일 이름, 전체 경로를 포함한 파일 이름 또는 콜론(:) 뒤에 현재 그룹에서의 1부터 시작하는 문서 인덱스를 붙인 값일 수 있습니다. 예: "filename.csv", "C:\\data\\filename.csv" 또는 ":2". 문서는 열려 있어야 합니다. `pszDocument1`과 `pszDocument2`가 모두 빈 문자열이면 활성 문서와 그 직전에 활성 상태였던 문서를 비교합니다. NULL은 지정할 수 없습니다.

`pszDocument2`

두 번째 문서를 식별하는 문자열을 지정합니다. 이 값의 형식은 pszDocument1과 같습니다.

`pszResultFileName`

nFlags 매개 변수에 COMPARE\_GENERATE\_REPORT를 지정하면 EmEditor는 비교 보고서를 지정한 파일 이름으로 저장합니다.

## 반환 값

반환 값은 다음 값 중 하나일 수 있습니다. 오류가 발생하면 반환 값은 음수 값입니다.

| 값 | 의미 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 첫 번째 문서를 찾을 수 없습니다. |
| E\_DOCUMENT\_2\_NOT\_FOUND | 두 번째 문서를 찾을 수 없습니다. |
| E\_FAIL | 지정되지 않은 오류입니다. |
| E\_NOT\_MDI | 탭을 사용하도록 설정해야 합니다. |
| E\_ABORT | 사용자가 중단했습니다. |
| E\_INVALIDARG | 플래그의 조합이 올바르지 않습니다. |
| S\_OK | 비교가 재설정되었거나(COMPARE\_RESET), 문서가 비교 없이 표시되었습니다(COMPARE\_SYNC\_SCROLL\_ONLY 또는 COMPARE\_SPLIT\_VIEW\_ONLY). |
| S\_DIFF | 두 문서가 동일하지 않습니다. |
| E\_DIFF | 두 문서가 동일하지 않습니다. COMPARE\_QUICK을 지정했는데 줄 수가 다르면 S\_DIFF 대신 이 음수 값이 반환됩니다. |
| S\_MATCHED | 두 문서가 동일합니다. |
| S\_MATCHED\_IGNORED | 무시한 부분을 제외하면 두 문서가 동일합니다. |

## 예시

다음 예시는 창의 처음 두 문서를 비교합니다. 탭이 사용하도록 설정되어 있어야 합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nFlags = COMPARE_TILE_VERT | COMPARE_SYNC_SCROLL_VERT | COMPARE_QUALITY_DEF;
	if( FAILED( Editor_Compare( hwndView, nFlags, L":1", L":2", NULL ) ) ){
		Editor_SetStatusW( hwndView, L"The documents cannot be compared." );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 17.7 이상에서 지원됩니다.
