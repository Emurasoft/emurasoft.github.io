# 내보낼 함수

|     |     |
| --- | --- |
| OnCommand( HWND hwnd ) | 메뉴 또는 도구 모음에서 플러그 인이 선택되었습니다. |
| QueryStatus( HWND hwnd, LPBOOL pbChecked ) | 명령이 사용 가능한지 여부와 플러그 인이 선택된(체크된) 상태인지 여부 등 플러그 인의 상태를 조회합니다. |
| OnEvents( HWND hwnd, UINT nEvent, LPARAM lParam ) | 상태가 변경되면 이 함수가<br> [이벤트](../event/index) 매개 변수와 함께 호출됩니다. |
| GetMenuTextID() | 플러그 인 메뉴 항목 텍스트의 리소스 ID를 가져옵니다. |
| GetStatusMessageID() | 상태 표시줄 텍스트와 도구 모음 도구 설명 텍스트를 \\n으로 결합한 문자열의 리소스 ID를 가져옵니다. |
| GetBitmapID() | 도구 모음에 표시되는 플러그 인의 비트맵 리소스 ID를 가져옵니다. |
| PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam ) | [플러그 인에 보내는 메시지](../plugin_message/index)를 사용하여 설정을 가져오거나 지정합니다. |

이 내보내기 함수들은 DEF 파일에 이 순서대로 정의해야 합니다. 컴파일할 때 호출 규약으로 \_stdcall을 선택해야 합니다. 자세한 내용은 EmEditor 웹 사이트 라이브러리의 플러그 인 샘플을 참조하십시오.
