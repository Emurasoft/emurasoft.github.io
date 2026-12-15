# EmEditor Professional과 EmEditor Standard 공통의 새로운 기능

## 새로운 명령

- [항상 위 - 켜짐 명령](../cmd/window/window_always_top_on)
- [항상 위 - 꺼짐 명령](../cmd/window/window_always_top_off)

## 새로운 옵션이 추가된 기존 대화 상자

- [사용자 지정 대화 상자](../dlg/customize/index)
- [구성 속성](../dlg/properties/index)의 [파일 페이지](../dlg/properties/file/index)

## 기타 새로운 기능

- [**파일 내 찾기** 명령](../cmd/search/grep) 실행 중에 취소할 수 있습니다.
- [**파일 내 찾기** 명령](../cmd/search/grep)에서 정규식에 멀티바이트 문자를 사용할 수 있습니다.
- 정규식을 사용한 검색이 더 빨라졌습니다.
- EmEditor가 다른 창을 검색하는 방법을 최적화하여 EmEditor 실행이 더 빨라졌습니다.
- 각 대화 상자에 **도움말** 버튼을 추가했습니다.
- **[명령 참조](../cmd/index)**와 **자주 묻는 질문** 등 더 자세한 내용으로 도움말을 보강했습니다.
- Windows 2000/XP/2003에서는 핵심 부분과 일부 대화 상자뿐 아니라 모든 대화 상자가 유니코드를 지원합니다.
- **[명령 줄 옵션](../howto/file/file_commandline)**에 /? 스위치를 추가했습니다.
- 기본적으로 삽입한 문자열을 [**실행 취소** 명령](../cmd/edit/edit_undo) 한 번으로 취소할 수 있습니다. [**사용자 지정** 대화 상자](../dlg/customize/index)의 [**고급** 페이지](../dlg/customize/advanced/index)에서 **문자 단위로 실행 취소 (EmEditor를 다시 시작해야 함)** 체크 박스를 선택 해제하면 이전 동작으로 되돌릴 수 있습니다.
- 추가 정보 파일(emeditor.txt)을 없애고 모든 정보를 도움말에 통합했습니다.
- 새로운 플러그 인 메시지 [EE\_SET\_SEL\_TYPE](../plugin/message/ee_set_sel_type), [EE\_GET\_STATUSA](../plugin/message/ee_get_statusa), [EE\_GET\_STATUSW](../plugin/message/ee_get_statusw), [EE\_INSERT\_FILEA](../plugin/message/ee_insert_filea), [EE\_INSERT\_FILEW](../plugin/message/ee_insert_filew), [EE\_GET\_ANCHOR\_POS](../plugin/message/ee_get_anchor_pos), [EE\_SET\_ANCHOR\_POS](../plugin/message/ee_set_anchor_pos)를 추가하고, 기존 메시지 [EE\_INSERT\_STRINGA](../plugin/message/ee_insert_stringa), [EE\_INSERT\_STRINGW](../plugin/message/ee_insert_stringw), [EE\_GET\_VERSION](../plugin/message/ee_get_version), [EE\_INFO](../plugin/message/ee_info), [EE\_SET\_CARET\_POS](../plugin/message/ee_set_caret_pos)에 새로운 기능을 추가했습니다.
- **기타 프로그램에 의하여 변경됨** 드롭다운 목록 상자의 **확인**, **자동 다시 로드**, **잠금 유지** 옵션을 사용하면, 파일의 읽기 전용 속성이 변경될 때 EmEditor의 읽기 전용 상태도 변경됩니다.
