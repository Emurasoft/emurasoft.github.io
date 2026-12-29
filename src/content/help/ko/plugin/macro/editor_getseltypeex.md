# Editor\_GetSelTypeEx

선택 상태의 유형을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetSelTypeEx( HWND hwnd, BOOL bNeedAlways );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bNeedAlways`

이 매개 변수가 TRUE이면 EE\_GET\_SEL\_TYPE은 아무것도 선택되지 않은 경우에도 선택 상태의 유형을 반환합니다. 이 매개 변수가 FALSE이면 아무것도 선택되지 않은 경우 EE\_GET\_SEL\_TYPE은 SEL\_TYPE\_NONE을 반환합니다. 이 매개 변수가 TRUE이면 SEL\_TYPE\_NONE은 반환되지 않으며, 아무것도 선택되지 않은 경우 유형은 보통 SEL\_TYPE\_CHAR입니다. 텍스트가 선택되어 있는지 확인하려면 SEL\_TYPE\_SELECTED를 검사하십시오.

## 반환 값

다음 값의 조합을 반환합니다. SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, SEL\_TYPE\_BOX는 서로 조합할 수 없습니다. SEL\_TYPE\_KEYBOARD, SEL\_TYPE\_KEEP, SEL\_TYPE\_MULTI, SEL\_TYPE\_SELECTED는 다른 값과 조합할 수 있습니다. 이 값들을 제외한 유형을 가져오려면 `(nSelType & SEL_TYPE_MASK)`를 사용하십시오. bNeedAlways가 TRUE이고 텍스트가 선택되어 있으면 SEL\_TYPE\_SELECTED와의 논리합이 반환됩니다. bNeedAlways가 FALSE이면 SEL\_TYPE\_SELECTED는 사용되지 않습니다.

셀 선택 모드에서는 셀을 편집하고 있지 않은 동안 선택한 셀이 보고되지 않습니다. 이때 유형은 아무것도 선택되지 않은 경우와 같습니다. 선택한 셀을 가져오려면 POS\_CELL\_LOGICAL을 지정하여 [Editor\_GetSelStart](editor_getselstart)와 [Editor\_GetSelEnd](editor_getselend)를 사용하십시오.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_NONE | 아무것도 선택되지 않았습니다. |
| SEL\_TYPE\_CHAR | 문자가 선택되었습니다. |
| SEL\_TYPE\_LINE | 줄이 선택되었습니다. |
| SEL\_TYPE\_BOX | 세로 영역이 선택되었습니다. |
| SEL\_TYPE\_KEYBOARD | 키보드로 선택되었습니다. |
| SEL\_TYPE\_KEEP | 커서가 이동하는 동안 선택 영역이 유지됩니다. |
| SEL\_TYPE\_MULTI | 선택 영역이 여러 개 있습니다. |
| SEL\_TYPE\_SELECTED | 선택됨(bNeedAlways = TRUE인 경우). |

## 예시

다음 예시는 선택 영역의 유형, 키보드로 선택했는지 여부, 다중 선택인지 여부를 표시합니다. TRUE를 지정하면 선택 영역이 비어 있어도 유형을 가져옵니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nType = Editor_GetSelTypeEx( hwndView, TRUE );
	WCHAR sz[80];
	swprintf_s( sz, L"Type: %d, with the keyboard: %s, multiple: %s", nType & SEL_TYPE_MASK, ( nType & SEL_TYPE_KEYBOARD ) ? L"Yes" : L"No", ( nType & SEL_TYPE_MULTI ) ? L"Yes" : L"No" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다. 단, bNeedAlways는 버전 5.00 이상에서 지원됩니다. 이전 버전에서는 bNeedAlways가 FALSE로 간주됩니다.
