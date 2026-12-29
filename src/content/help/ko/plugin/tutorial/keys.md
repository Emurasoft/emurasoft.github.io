# 키 처리 (튜토리얼)

이 페이지에서는 플러그 인이 EmEditor보다 먼저 키를 처리하는 방법을 보여 줍니다. {{win}}

## 플러그 인의 바로 가기 키

키로 플러그 인을 실행하는 데에는 코드가 필요 없습니다. 사용자가 구성 속성의 [**키보드** 페이지](../../dlg/properties/keyboard/index)에서 키를 할당하면 됩니다. 플러그 인은 **플러그 인** 범주에 있습니다.

## 키의 동작을 변경하려면

EmEditor는 바로 가기 키를 처리하기 전에 메시지마다 `PreTranslateMessage`를 호출합니다. 이 함수가 TRUE를 반환하면 EmEditor는 그 메시지를 처리하지 않습니다.

다음 예시에서는 TAB 키를 누르면 커서 위치의 약어가 전체 텍스트로 바뀝니다. 약어가 없으면 평소처럼 탭이 삽입됩니다.

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message != WM_KEYDOWN || pMsg->wParam != VK_TAB || pMsg->hwnd != hwndView )  return FALSE;
	if( GetKeyState( VK_CONTROL ) < 0 || GetKeyState( VK_SHIFT ) < 0 )  return FALSE;
	if( Editor_GetSelTypeEx( hwndView, FALSE ) != SEL_TYPE_NONE )  return FALSE;   // 텍스트가 선택됨: TAB 키로 텍스트를 바꾸거나 들여씀

	struct { LPCWSTR pszShort; LPCWSTR pszLong; } const list[] = {
		{ L"btw", L"by the way" },
		{ L"brgds", L"Best regards," },
	};
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	for( const auto& i : list ){
		const size_t cch = wcslen( i.pszShort );
		if( str.length() < cch || str.compare( str.length() - cch, cch, i.pszShort ) != 0 )  continue;
		if( str.length() > cch && iswalnum( str[str.length() - cch - 1] ) )  continue;   // 다른 단어의 끝부분

		POINT_PTR ptStart = { pt.x - (LONG_PTR)cch, pt.y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
		Editor_InsertW( hwndView, i.pszLong );
		return TRUE;   // EmEditor가 탭을 삽입하지 않음
	}
	return FALSE;
}
```

클래스에서 FALSE를 반환하는 `PreTranslateMessage` 함수를 다음 줄로 바꿉니다.

```cpp
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

`GetLine` 함수는 [줄 다루기 (튜토리얼)](lines)에 있습니다.

## 규칙

- 이 함수는 마우스 이동을 포함한 모든 메시지에 대해 실행됩니다. 필요한 메시지가 아니면 즉시 반환하십시오.
- `pMsg->hwnd`를 `hwndView`와 비교하십시오. 비교하지 않으면 사용자가 찾기 도구 모음이나 다른 모음에서 입력하는 키도 플러그 인이 처리하게 됩니다.
- CTRL 키와 SHIFT 키는 `GetKeyState`로, ALT 키는 `WM_SYSKEYDOWN` 메시지로 확인하십시오.
- 키를 실제로 처리한 경우에만 TRUE를 반환하십시오.

플러그 인이 사용자 지정 모음에 컨트롤이 있는 창을 표시하는 경우, 그 창의 키도 이 함수에서 처리합니다. 예시는 [사용자 지정 모음 (튜토리얼)](custom_bar)에 있습니다.

## 참조

- [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg)
- [입력한 문자에 반응하기 (튜토리얼)](typing)
- [Editor\_KeyboardProp](../macro/editor_keyboardprop)
- [플러그 인 하나에 여러 명령 넣기 (튜토리얼)](several_commands)
- [커서 위치에 목록 표시 (튜토리얼)](word_list)
