# 플러그 인 메시지

| 메시지 | 설명 |
| --- | --- |
| [EP\_DISABLE\_AUTO\_COMPLETE](ep_disable_auto_complete) | 괄호/따옴표 자동 완성 기능을 사용하지 않도록 할지 여부를 조회합니다. |
| [EP\_GET\_BITMAP](ep_get_bitmap) | 도구 모음에 표시되는 플러그 인의 다양한 크기와 색 농도에 대한 비트맵 리소스 ID를 가져옵니다. |
| [EP\_GET\_INFO](ep_get_info) | 플러그 인에 대한 정보를 가져옵니다. |
| [EP\_GET\_MASK](ep_get_mask) | 도구 모음에 있는 플러그 인 버튼의 마스크 색을 가져옵니다. |
| [EP\_GET\_MENU\_TEXT](ep_get_menu_text) | 플러그 인 메뉴 항목 텍스트를 가져옵니다. |
| [EP\_GET\_NAME](ep_get_name) | 플러그 인 이름을 가져옵니다. |
| [EP\_GET\_STATUS\_MESSAGE](ep_get_status_message) | 상태 표시줄 텍스트와 도구 모음 도구 설명 텍스트를 결합한 문자열을 가져옵니다. |
| [EP\_GET\_VERSION](ep_get_version) | 플러그 인 버전을 가져옵니다. |
| [EP\_QUERY\_PROPERTIES](ep_query_properties) | 속성을 사용할 수 있는지 여부를 조회합니다. |
| [EP\_QUERY\_UNINSTALL](ep_query_uninstall) | 플러그 인을 제거할 수 있는지 여부를 조회합니다. |
| [EP\_SET\_PROPERTIES](ep_set_properties) | 플러그 인에 속성을 표시하도록 요청합니다. |
| [EP\_SET\_UNINSTALL](ep_set_uninstall) | 플러그 인을 제거합니다. |
| [EP\_PRE\_TRANSLATE\_MSG](ep_pre_translate_msg) | 각 Windows 메시지가 변환되기 전에 호출됩니다. |
| [EP\_USE\_DROPPED\_FILES](ep_use_dropped_files) | 플러그 인이 끌어 놓은 파일을 사용하려는지 여부를 조회합니다. |
| [EP\_USER\_MSG](ep_user_msg) | 플러그 인에 사용자 정의 메시지를 보냅니다. |
| [EP\_SYNC\_NOW](ep_sync_now) | 동기화 기능이 지원되는 경우 플러그 인에 지금 동기화하도록 지시합니다. |

EmEditor는 플러그 인이 내보내는 [PlugInProc 함수](../exports/index)에 이 메시지를 보냅니다.

이 상수는 헤더 파일(plugin.h)에 정의되어 있습니다.

```{toctree}
:maxdepth: 1
:hidden:
ep_disable_auto_complete
ep_get_bitmap
ep_get_info
ep_get_mask
ep_get_menu_text
ep_get_name
ep_get_status_message
ep_get_version
ep_pre_translate_msg
ep_query_properties
ep_query_uninstall
ep_set_properties
ep_set_uninstall
ep_sync_now
ep_use_dropped_files
ep_user_msg
```
