# 이벤트

예시는 [이벤트 처리 (튜토리얼)](../tutorial/events), [이벤트의 순서 (튜토리얼)](../tutorial/event_order)을 참조하십시오.

| 이벤트 | 설명 |
| --- | --- |
| EVENT\_CARET\_MOVED | 커서 위치가 이동되었습니다. |
| EVENT\_CHANGE | 텍스트가 변경되었습니다. |
| EVENT\_CHAR | 문자가 삽입되었습니다. LOWORD (lParam)는 삽입된 유니코드 문자 코드를 나타냅니다. Enter 키를 누를 때도 호출되지만(문자 코드 10), Backspace 키, Delete 키, 붙여 넣은 텍스트에 대해서는 호출되지 않습니다. |
| EVENT\_CLOSE | EmEditor가 실행되는 동안 플러그 인이 메모리에서 해제되기 전에 호출됩니다. 예를 들어 사용자가 플러그 인을 목록에서 삭제하거나 제거하는 경우, 또는 플러그 인을 다시 로드하는 경우입니다. 플러그 인은 리소스를 해제하고 DLL 파일을 제거할 수 있는 상태로 만들어야 합니다. [OnEvents 함수](../exports/index)의 첫 번째 매개 변수 hwnd는 보통 NULL이지만, 보기의 창 핸들일 수도 있습니다. 이 이벤트는 EmEditor를 종료할 때는 전송되지 않으므로, 플러그 인의 데이터는 EVENT\_CLOSE\_FRAME이 전송될 때 저장하십시오. |
| EVENT\_CLOSE\_FRAME | EmEditor 프레임 창이 닫힐 때 호출됩니다. [프레임워크](../framework/index)를 사용하면 EmEditor가 계속 실행되는 동안 플러그 인이 제거될 때도 발생하며, 이때 hwndView는 NULL입니다. (EmEditor 버전 5.00 이상에서 지원됩니다.) |
| EVENT\_CONFIG\_CHANGED | 현재 구성의 속성이 변경되었습니다. 이 이벤트는 새 문서를 만들 때와 다른 구성을 사용하는 문서로 전환할 때도 호출됩니다. 파일을 열거나 같은 구성의 문서로 전환할 때는 보통 호출되지 않으므로, 이러한 경우를 감지하려면 EVENT\_FILE\_OPENED와 EVENT\_DOC\_SEL\_CHANGED를 사용하십시오. |
| EVENT\_CREATE | EmEditor가 시작되었거나 플러그 인이 로드된 직후에 호출됩니다. LOWORD(lParam)는 플러그 인 자신의 명령 ID를 나타냅니다. |
| EVENT\_CREATE\_FRAME | 새 EmEditor 프레임 창이 생성될 때 호출됩니다. 이 이벤트는 탭이 사용 또는 사용 안 함으로 설정될 때와, 플러그 인이 다시 로드된 후 열려 있는 각 프레임 창에 대해서도 호출됩니다. LOWORD(lParam)는 플러그 인 자신의 명령 ID를 나타냅니다. (EmEditor 버전 5.00 이상에서 지원됩니다.) |
| EVENT\_CUSTOM\_BAR\_CLOSED | 사용자 지정 모음이 닫혔을 때 호출됩니다. 사용자 지정 모음이 닫히면 EmEditor는 클라이언트 창에 대해 DestroyWindow()를 호출합니다. lParam은 [CUSTOM\_BAR\_CLOSE\_INFO 구조체](../structure/custom_bar_close_info)에 대한 포인터를 나타냅니다. 이 이벤트는 모든 플러그 인에 보내지며 EmEditor 자체의 사용자 지정 모음에 대해서도 보내지므로, nID 멤버를 자신의 사용자 지정 모음 ID와 비교하십시오. (EmEditor 버전 6.00 이상에서 지원됩니다.) |
| EVENT\_CUSTOM\_BAR\_CLOSING | 사용자 지정 모음이 닫히려고 할 때 호출됩니다. lParam은 [CUSTOM\_BAR\_CLOSE\_INFO 구조체](../structure/custom_bar_close_info)에 대한 포인터를 나타냅니다. 이 이벤트는 모든 플러그 인에 보내지며 EmEditor 자체의 사용자 지정 모음에 대해서도 보내지므로, nID 멤버를 자신의 사용자 지정 모음 ID와 비교하십시오. (EmEditor 버전 6.00 이상에서 지원됩니다.) |
| EVENT\_DOC\_CLOSE | 문서가 닫히려고 할 때 호출됩니다. lParam은 닫히는 문서의 핸들(HEEDOC)을 나타냅니다. (EmEditor 버전 5.00 이상에서 지원됩니다.) |
| EVENT\_DOC\_SEL\_CHANGED | 활성 문서가 변경될 때 호출됩니다. (EmEditor 버전 5.00 이상에서 지원됩니다.) |
| EVENT\_DROPPED | EmEditor 프레임 창에 파일을 끌어다 놓았습니다. (EmEditor 버전 8.00 이상에서 지원됩니다.) |
| EVENT\_FILE\_OPENED | 파일이 열렸습니다. |
| EVENT\_HISTORY | 텍스트가 변경될 때마다 호출됩니다. 모두 바꾸기에서는 호출되지 않으며, 실행 취소 또는 다시 실행에서는 한 번의 작업에 최대 한 번만 호출됩니다. 정렬이나 중복 줄 삭제에서도 호출되지 않으며, 빠른 보기 모드에서도 호출되지 않습니다. lParam은 [HISTORY\_INFO 구조체](../structure/history_info)에 대한 포인터를 나타냅니다. (EmEditor 버전 9.00 이상에서 지원됩니다.) |
| EVENT\_IDLE | 유휴 상태일 때 호출됩니다. (EmEditor 버전 6.00 이상에서 지원됩니다.) |
| EVENT\_KILL\_FOCUS | 포커스를 잃었습니다. |
| EVENT\_MODIFIED | 수정 상태가 변경되었습니다. |
| EVENT\_SAVING | 문서가 저장되려고 합니다. lParam은 저장되는 문서의 핸들(HEEDOC)을 나타내며, 이 문서는 활성 문서가 아닐 수도 있습니다. 문서의 복사본을 저장하는 경우나 문서가 빠른 보기 모드인 경우에는 이 이벤트가 전송되지 않습니다. (EmEditor 버전 8.00 이상에서 지원됩니다.) |
| EVENT\_SCROLL | 스크롤 막대 위치가 변경되었습니다. |
| EVENT\_SEL\_CHANGED | 텍스트의 선택 영역이 변경되었습니다. |
| EVENT\_SET\_FOCUS | 포커스가 설정되었습니다. |
| EVENT\_TAB\_MOVED | 탭이 이동되었을 때 호출됩니다. (EmEditor 버전 5.00 이상에서 지원됩니다.) |
| EVENT\_TEMP\_SAVING | 사용자가 임시 문서를 저장하려고 할 때 호출됩니다. 파일 저장은 플러그 인이 담당합니다. 이 이벤트는 임시 문서가 닫힐 때에도 호출되며, 이 경우 nFlags 멤버는 TEMP\_INFO\_QUIT이고 저장할 텍스트는 없습니다. lParam은 [TEMP\_INFO 구조체](../structure/temp_info)에 대한 포인터를 나타냅니다. 이 이벤트는 모든 플러그 인에 보내지므로 nID 멤버를 자신의 임시 문서 ID와 비교하십시오. (EmEditor 버전 9.00 이상에서 지원됩니다.) |
| EVENT\_TOOLBAR\_CLOSED | 사용자 지정 도구 모음이 닫혔을 때 호출됩니다. EVENT\_CUSTOM\_BAR\_CLOSED 메시지와 달리 EmEditor는 클라이언트 창을 소멸시키지 않습니다. lParam은 [TOOLBAR\_INFO 구조체](../structure/toolbar_info)에 대한 포인터를 나타냅니다. 이 이벤트는 도구 모음을 연 플러그 인에만 보내집니다. (EmEditor 버전 7.00 이상에서 지원됩니다.) |
| EVENT\_TOOLBAR\_SHOW | 사용자 지정 도구 모음이 숨겨지거나 표시될 때(RBBS\_HIDDEN 스타일이 전환될 때) 호출됩니다. lParam은 [TOOLBAR\_INFO 구조체](../structure/toolbar_info)에 대한 포인터를 나타냅니다. 이 이벤트는 모든 플러그 인에 보내지므로 nID 멤버를 자신의 도구 모음 ID와 비교하십시오. (EmEditor 버전 7.00 이상에서 지원됩니다.) |
| EVENT\_UI\_CHANGED | UI가 변경될 때 호출됩니다. lParam은 다음 값 중 하나입니다: UI\_CHANGED\_LANGUAGE (1), UI\_CHANGED\_TOOLBARS (2) 또는 UI\_CHANGED\_DPI (3). UI\_CHANGED\_DPI는 UI\_CHANGED\_LANGUAGE \| UI\_CHANGED\_TOOLBARS와 같으므로 비트를 검사하지 말고 lParam을 각 값과 비교하십시오. 이 이벤트는 버전 13.00 이전에는 EVENT\_LANGUAGE라는 이름이었습니다. |

이 이벤트들은 [OnEvents](../exports/index) 함수의 nEvent 매개 변수로 사용됩니다. 한 번의 호출에 여러 이벤트가 결합될 수 있으므로 `if( nEvent & EVENT_CHANGE )`처럼 각 이벤트를 비트 플래그로 검사하십시오.

플러그 인이 이벤트를 처리하는 동안에는 자신의 동작으로 발생하는 대부분의 이벤트가 보내지지 않습니다. EVENT\_CHAR와 사용자 지정 모음, 사용자 지정 도구 모음, 임시 문서의 이벤트 등은 예외입니다.

이 상수들은 헤더 파일(plugin.h)에 정의되어 있습니다.
