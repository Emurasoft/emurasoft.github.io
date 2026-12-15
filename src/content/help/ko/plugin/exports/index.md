# 내보낼 함수

|     |     |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 메뉴 또는 도구 모음에서 플러그 인이 선택되었습니다. |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | 명령이 사용 가능한지 여부와 플러그 인이 선택된(체크된) 상태인지 여부 등 플러그 인의 상태를 조회합니다. |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 상태가 변경되면 이 함수가<br> [이벤트](../event/index) 매개 변수와 함께 호출됩니다. |
| `UINT GetMenuTextID()` | 플러그 인 메뉴 항목 텍스트의 리소스 ID를 가져옵니다. 반환 값이 0이면 EmEditor는 [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) 메시지를 보내 텍스트를 가져옵니다. |
| `UINT GetStatusMessageID()` | 상태 표시줄 텍스트와 도구 모음 도구 설명 텍스트를 \\n으로 결합한 문자열의 리소스 ID를 가져옵니다. 반환 값이 0이면 EmEditor는 [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) 메시지를 보내 텍스트를 가져옵니다. |
| `UINT GetBitmapID()` | 도구 모음에 표시되는 플러그 인의 비트맵 리소스 ID를 가져옵니다. |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | [플러그 인에 보내는 메시지](../plugin_message/index)를 사용하여 설정을 가져오거나 지정합니다. |

각 함수는 `__stdcall` 호출 규약을 사용하여 `extern "C"`로 내보내야 합니다. 샘플 플러그 인은 DEF 파일에서 이 순서대로 함수를 내보냅니다. EmEditor는 이름으로 함수를 찾습니다. PlugInProc는 선택 사항입니다. 다른 함수가 하나라도 없으면 EmEditor는 플러그 인을 사용 안 함으로 설정합니다. 자세한 내용은 EmEditor 웹 사이트 라이브러리의 플러그 인 샘플을 참조하십시오.
