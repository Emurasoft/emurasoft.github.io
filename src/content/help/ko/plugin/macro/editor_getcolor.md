# Editor\_GetColor

지정한 부분의 텍스트 색, 배경색 및 스타일을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_COLOR](../message/ee_get_color) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_GetColor( HWND hwnd, BOOL bFind, UINT nIndex, COLORREF* pclrText, COLORREF* pclrBack, int* pnAttr );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bFind`

찾기의 색을 가져오려면 TRUE를, 다른 부분의 색을 가져오려면 FALSE를 지정합니다.

`nIndex`

색을 가져올 인덱스를 지정합니다. bFind가 FALSE이면 인덱스는 MAX\_SMART\_COLOR보다 작아야 합니다. bFind가 TRUE이면 인덱스 0은 찾기의 색이고, 1 이상은 강조 표시된 검색 문자열의 색입니다.

`pclrText`

텍스트 색을 받을 포인터를 지정합니다. 색의 RGB 값이거나 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| DEFAULT\_COLOR | Windows 시스템 색이 사용됩니다. |
| TRANSPARENT\_COLOR | 색이 투명합니다. |

`pclrBack`

배경색을 받을 포인터를 지정합니다. 색의 RGB 값이거나 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| DEFAULT\_COLOR | Windows 시스템 색이 사용됩니다. |
| TRANSPARENT\_COLOR | 색이 투명합니다. |

`pnAttr`

스타일을 받을 포인터를 지정합니다. 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 글꼴이 보통입니다. |
| SMART\_COLOR\_FONT\_UNDERLINE | 글꼴에 밑줄이 있습니다. |
| SMART\_COLOR\_FONT\_BOLD | 글꼴이 굵게입니다. |
| SMART\_COLOR\_FONT\_ITALIC | 글꼴이 기울임꼴입니다. |
| SMART\_COLOR\_FONT\_WIGGLY | 글꼴에 물결선이 있습니다. |
| SMART\_COLOR\_FONT\_DOTTED | 선의 경우 지정한 선이 점선이 됩니다. |
| SMART\_COLOR\_FONT\_THICK\_LINE | 선의 경우 지정한 선이 굵은 선이 됩니다. |

## 반환 값

성공하면 반환 값은 TRUE이고, 실패하면 FALSE입니다.

## 예시

다음 예시는 구성의 일반 텍스트의 색을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLORREF clrText, clrBack;
	int nAttr;
	if( !Editor_GetColor( hwndView, FALSE, SMART_COLOR_NORMAL, &clrText, &clrBack, &nAttr ) )  return;
	if( clrText == DEFAULT_COLOR )  clrText = GetSysColor( COLOR_WINDOWTEXT );
	if( clrBack == DEFAULT_COLOR )  clrBack = GetSysColor( COLOR_WINDOW );
	WCHAR sz[80];
	swprintf_s( sz, L"Text: #%02X%02X%02X, Background: #%02X%02X%02X", GetRValue( clrText ), GetGValue( clrText ), GetBValue( clrText ), GetRValue( clrBack ), GetGValue( clrBack ), GetBValue( clrBack ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 14.4 이상에서 지원됩니다.
