# 입력한 문자에 반응하기 (튜토리얼)

플러그 인은 사용자의 입력에 반응하여 단어를 고치거나 완성하는 등의 작업을 할 수 있습니다. {{win}}

## 사용자가 입력한 문자열을 바꾸려면

`EVENT_CHAR`는 문자가 삽입된 후에 발생합니다. `lParam`의 하위 워드가 그 문자입니다.

다음 예시는 `(c)`를 `©`로 바꿉니다.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHAR ) || LOWORD( lParam ) != L')' )  return;

	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // 커서는 새 문자의 뒤에 있음
	const std::wstring str = GetLine( hwndView, pt.y );
	if( pt.x < 3 || str.compare( pt.x - 3, 3, L"(c)" ) != 0 )  return;

	POINT_PTR ptStart = { pt.x - 3, pt.y };
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE이면 텍스트를 선택
	Editor_InsertW( hwndView, L"\u00a9" );
}
```

`GetLine` 함수는 [줄 다루기 (튜토리얼)](lines)에 있습니다. 먼저 문자를 검사하고, 필요한 문자일 때만 텍스트를 읽으십시오. 그러면 플러그 인 때문에 입력이 느려지지 않습니다.

## 무엇이 변경되었는지 확인하려면

`EVENT_CHANGE`는 텍스트가 변경되었다는 사실만 알려 줍니다. `EVENT_HISTORY`는 무엇이 어디에서 삽입되거나 삭제되었는지도 알려 줍니다.

다음 예시는 변경될 때마다 그 내용을 **출력 모음**에 씁니다.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_HISTORY ) )  return;

	const HISTORY_INFO* pInfo = (const HISTORY_INFO*)lParam;
	std::wstring str;
	switch( pInfo->nFlags & HISTORY_TYPE_MASK ){
	case HISTORY_INSERT_CHAR:
		str = L"typed a character";
		break;
	case HISTORY_INSERT_STRING:
		str = L"inserted a text";
		break;
	case HISTORY_BACK_SPACE:
	case HISTORY_DELETE_CHAR:
		str = L"deleted a character: ";
		str += (WCHAR)pInfo->nChar;
		break;
	case HISTORY_DELETE_STRING:
		str = L"deleted a text: ";
		if( pInfo->pszString != NULL )  str += pInfo->pszString;
		break;
	default:
		return;
	}
	if( pInfo->nFlags & HISTORY_INSIDE_UNDO )  str += L" (Undo)";
	str += L"\r\n";
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT );
}
```

모든 필드에 대한 설명은 [HISTORY\_INFO](../structure/history_info)를 참조하십시오. 모두 바꾸기를 실행하면 이 이벤트가 발생하지 않습니다. 다른 명령에서는 매우 자주 발생할 수 있으므로 간단한 작업만 하십시오.

## 괄호의 자동 완성을 끄려면

EmEditor는 사용자가 여는 괄호를 입력하면 닫는 괄호를 삽입할 수 있습니다. 플러그 인이 직접 이 작업을 하는 경우에는 `DisableAutoComplete`에서 TRUE를 반환하십시오. 예시는 [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete)에 있습니다.

## 참조

- [키 처리 (튜토리얼)](keys)
- [이벤트 처리 (튜토리얼)](events)
- [이벤트](../event/index)
- [이벤트의 순서 (튜토리얼)](event_order)
- [커서 위치에 목록 표시 (튜토리얼)](word_list)
