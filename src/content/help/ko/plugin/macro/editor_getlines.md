# Editor\_GetLines

현재 문서의 줄 수를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_LINES](../message/ee_get_lines) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetLines( HWND hwnd, int nLogical );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLogical`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |

## 반환 값

EmEditor의 줄 수를 반환합니다. 마지막 줄이 줄 바꿈으로 끝나면 그 다음 줄도 셉니다. 텍스트가 비어 있으면 1을 반환합니다.

## 예시

다음 예시는 문서의 줄 수를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
