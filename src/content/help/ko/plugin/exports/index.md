# 내보낼 함수

| 함수 | 설명 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 메뉴, 도구 모음, 바로 가기 키 또는 매크로([`ExecutePlugin` 메서드](../../macro/editor/editor_executeplugin))에서 플러그 인을 실행하면 호출됩니다. |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | 플러그 인의 상태를 조회합니다. 명령을 사용할 수 있으면 TRUE를 반환하고, 명령을 선택된(체크된) 상태로 표시하려면 `*pbChecked`를 TRUE로 설정합니다. |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 상태가 변경되면 호출됩니다. `nEvent`는 하나 이상의 [이벤트](../event/index)를 조합한 값이므로 각 이벤트를 비트 플래그로 검사하십시오. EVENT\_CLOSE의 경우 `hwndView`는 일반적으로 NULL입니다. |
| `UINT GetMenuTextID()` | 플러그 인 메뉴 항목 텍스트의 리소스 ID를 가져옵니다. 반환 값이 0이면 EmEditor는 [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) 메시지를 보내 텍스트를 가져옵니다. |
| `UINT GetStatusMessageID()` | 상태 표시줄 텍스트와 도구 모음 도구 설명 텍스트를 \\n으로 결합한 문자열의 리소스 ID를 가져옵니다. 반환 값이 0이면 EmEditor는 [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) 메시지를 보내 텍스트를 가져옵니다. |
| `UINT GetBitmapID()` | 도구 모음에 표시되는 플러그 인의 비트맵 리소스 ID를 가져옵니다. EmEditor는 먼저 [EP\_GET\_BITMAP](../plugin_message/ep_get_bitmap) 메시지를 보내고, 결과가 0이거나 플러그 인이 PlugInProc를 내보내지 않는 경우에만 이 함수를 호출합니다. |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | 설정을 가져오거나 지정하는 [플러그 인에 보내는 메시지](../plugin_message/index)를 받습니다. |

각 함수는 `__stdcall` 호출 규약을 사용하여 `extern "C"`로 내보내야 합니다. 샘플 플러그 인은 DEF 파일에서 이 순서대로 함수를 내보냅니다. EmEditor는 이름으로 함수를 찾습니다.

PlugInProc는 선택 사항입니다. OnEvents가 없으면 EmEditor는 플러그 인을 로드하지 않습니다. 다른 함수가 없으면 EmEditor는 플러그 인을 로드하지만, 해당 함수가 처음 필요할 때 플러그 인을 사용 안 함으로 설정합니다.

자세한 내용은 [GitHub의 샘플 플러그 인](https://github.com/Emurasoft)을 참조하십시오.

프레임워크를 사용하지 않는 간단한 예시는 [프레임워크 없이 플러그 인 만들기 (튜토리얼)](../tutorial/no_framework)을 참조하십시오.
