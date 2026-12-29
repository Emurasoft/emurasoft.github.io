# Editor\_GetSelType

선택 상태의 유형을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetSelType( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

다음 값의 조합을 반환합니다. SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, SEL\_TYPE\_BOX는 서로 조합되지 않습니다. SEL\_TYPE\_KEYBOARD, SEL\_TYPE\_KEEP, SEL\_TYPE\_MULTI는 다른 값과 조합될 수 있습니다. 이 값을 제외한 유형을 가져오려면 `(nSelType & SEL_TYPE_MASK)`를 사용합니다.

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

## 예시

다음 예시는 선택 상태의 유형을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR psz = L"No selection";
	switch( Editor_GetSelType( hwndView ) & SEL_TYPE_MASK ){
	case SEL_TYPE_CHAR:  psz = L"Characters";  break;
	case SEL_TYPE_LINE:  psz = L"Lines";  break;
	case SEL_TYPE_BOX:   psz = L"Vertical selection";  break;
	}
	MessageBoxW( hwndView, psz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다.
