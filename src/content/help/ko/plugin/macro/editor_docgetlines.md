# Editor\_DocGetLines

지정한 문서의 줄 수를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_LINES](../message/ee_get_lines) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_DocGetLines( HWND hwnd, int iDoc, int nLogical );
UINT_PTR Editor_DocGetLines( HWND hwnd, HEEDOC hDoc, int nLogical );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서가 있는 탭의 0부터 시작하는 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`hDoc`

대상 문서의 핸들을 지정합니다. NULL을 지정하면 현재 활성 문서가 대상이 됩니다.

`nLogical`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |

## 반환 값

문서의 줄 수를 반환합니다. 마지막 줄이 개행으로 끝나면 그 다음 줄도 셉니다. 텍스트가 비어 있으면 1을 반환합니다.

## 예시

다음 예시는 열려 있는 모든 문서의 줄 수를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nTotal = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		nTotal += Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W );
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d documents have %Iu lines.", nDocs, nTotal );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
