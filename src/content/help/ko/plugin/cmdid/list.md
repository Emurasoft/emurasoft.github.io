# 명령 ID 목록

이 페이지에는 모든 명령의 ID가 있습니다. 명령을 찾으려면 브라우저에서 CTRL+F를 누르십시오. 명령을 실행하려면 플러그 인에서는 [Editor\_ExecCommand](../macro/editor_execcommand)를, 매크로에서는 [ExecuteCommandByID](../../macro/editor/editor_executecommandbyid)를 사용하십시오.

번호가 두 개 있는 명령은 최근 파일처럼 여러 항목으로 된 목록입니다. 첫 번째 항목에는 0을, 두 번째 항목에는 1을 더하는 식으로 번호를 구하십시오.

## 파일 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3843 | `EEID_FILE_SAVE_ALL_AS` | [인코딩하여 모두 저장 명령](../../cmd/file/file_save_all_as) |
| 3924 | `EEID_WORKSPACE_OPEN` | [작업 영역 열기 명령](../../cmd/file/workspace_open) |
| 3925 | `EEID_WORKSPACE_SAVE_AS` | [다른 이름으로 작업 영역 저장 명령](../../cmd/file/workspace_save_as) |
| 3926 | `EEID_WORKSPACE_SAVE_CURRENT` | [작업 영역 저장 명령](../../cmd/file/workspace_save_current) |
| 3934 | `EEID_SAVE_CLOSE_DESKTOP` | [저장 후 모두 닫기 (현재 데스크톱만) 명령](../../cmd/file/save_close_desktop) |
| 3935 | `EEID_CLOSE_DESKTOP` | [모두 닫기 (현재 데스크톱만) 명령](../../cmd/file/close_desktop) |
| 3936 | `EEID_QUIT_DESKTOP` | [저장 없이 모두 닫기 (현재 데스크톱만) 명령](../../cmd/file/quit_desktop) |
| 3937 | `EEID_SAVE_WORKSPACE_CLOSE_DESKTOP` | [작업 영역 저장, 저장 후 모두 닫기 (현재 데스크톱만) 명령](../../cmd/file/save_workspace_close_desktop) |
| 3938 | `EEID_SAVE_WORKSPACE_QUIT_DESKTOP` | [작업 영역 저장 후 모두 닫기 (현재 데스크톱만) 명령](../../cmd/file/save_workspace_quit_desktop) |
| 4051 | `EEID_ADVANCED_OPEN` | [고급 열기 명령](../../cmd/file/advanced_open) |
| 4096 | `EEID_FILE_NEW` | [새 텍스트 명령](../../cmd/file/file_new) |
| 4097 | `EEID_FILE_OPEN` | [열기 명령](../../cmd/file/file_open) |
| 4098 | `EEID_FILE_CLOSE_OPEN` | [닫은 후 열기 명령](../../cmd/file/file_close_open) |
| 4099 | `EEID_FILE_SAVE` | [저장 명령](../../cmd/file/file_save) |
| 4100 | `EEID_FILE_SAVE_AS` | [다른 이름으로 저장 명령](../../cmd/file/file_save_as) |
| 4101 | `EEID_FILE_SAVE_ALL` | [모두 저장 명령](../../cmd/file/file_save_all) |
| 4102 | `EEID_FILE_SAVE_ANSI` | [시스템 기본 인코딩으로 저장 명령](../../cmd/file/file_save_ansi) |
| 4103 | `EEID_FILE_SAVE_JIS` | [일본어 JIS로 저장 명령](../../cmd/file/file_save_jis) |
| 4104 | `EEID_FILE_SAVE_EUC` | [일본어 EUC로 저장 명령](../../cmd/file/file_save_euc) |
| 4105 | `EEID_SAVE_AS_CRLF` | [개행 문자를 CR+LF로 저장 명령](../../cmd/file/save_as_crlf) |
| 4106 | `EEID_SAVE_AS_CR` | [개행 문자를 CR로만 저장 명령](../../cmd/file/save_as_cr) |
| 4107 | `EEID_SAVE_AS_LF` | [개행 문자를 LF로만 저장 명령](../../cmd/file/save_as_lf) |
| 4109 | `EEID_FILE_RELOAD` | [같은 인코딩으로 다시 로드 명령](../../cmd/file/file_reload) |
| 4110 | `EEID_FILE_RELOAD_ANSI` | [시스템 기본 인코딩으로 다시 로드 명령](../../cmd/file/file_reload_ansi) |
| 4111 | `EEID_FILE_RELOAD_JIS` | [일본어 JIS로 다시 로드 명령](../../cmd/file/file_reload_jis) |
| 4112 | `EEID_FILE_RELOAD_EUC` | [일본어 EUC로 다시 로드 명령](../../cmd/file/file_reload_euc) |
| 4114 | `EEID_FILE_PRINT` | [인쇄 명령](../../cmd/file/file_print) |
| 4115 | `EEID_FILE_PRINT_DIRECT` | [지금 인쇄 명령](../../cmd/file/file_print_direct) |
| 4116 | `EEID_FILE_SAVE_EXIT` | [저장 후 닫기 명령](../../cmd/file/file_save_exit) |
| 4117 | `EEID_APP_EXIT` | [닫기 명령](../../cmd/file/app_exit) |
| 4118 | `EEID_SAVE_EXIT_ALL` | [저장 후 모두 닫기 명령](../../cmd/file/save_exit_all) |
| 4119 | `EEID_EXIT_ALL` | [모두 닫기 명령](../../cmd/file/exit_all) |
| 4120 | `EEID_APP_QUIT` | [저장 없이 닫기 명령](../../cmd/file/app_quit) |
| 4121 | `EEID_NEW_TRAY_ICON` | [트레이 아이콘 표시 명령 {{win}}](../../cmd/file/new_tray_icon) |
| 4123 | `EEID_FILE_NEW_PASTE` | [새로 만들기 후 붙여넣기 명령](../../cmd/file/file_new_paste) |
| 4252 | `EEID_FILE_SAVE_RENAME` | [이름 변경 명령](../../cmd/file/file_save_rename) |
| 4254 | `EEID_FILE_SAVE_UNICODE` | [UTF-16LE로 저장 명령](../../cmd/file/file_save_unicode) |
| 4255 | `EEID_FILE_SAVE_UTF8` | [UTF-8로 저장 명령](../../cmd/file/file_save_utf8) |
| 4256 | `EEID_FILE_SAVE_UTF7` | [UTF-7로 저장 명령](../../cmd/file/file_save_utf7) |
| 4257 | `EEID_FILE_RELOAD_UNICODE` | [UTF-16LE로 다시 로드 명령](../../cmd/file/file_reload_unicode) |
| 4258 | `EEID_FILE_RELOAD_UTF8` | [UTF-8로 다시 로드 명령](../../cmd/file/file_reload_utf8) |
| 4259 | `EEID_FILE_RELOAD_UTF7` | [UTF-7로 다시 로드 명령](../../cmd/file/file_reload_utf7) |
| 4260 | `EEID_FILE_SAVE_UNICODE_BIGENDIAN` | [UTF-16BE로 저장 명령](../../cmd/file/file_save_unicode_bigendian) |
| 4261 | `EEID_FILE_RELOAD_UNICODE_BIGENDIAN` | [UTF-16BE로 다시 로드 명령](../../cmd/file/file_reload_unicode_bigendian) |
| 4263 | `EEID_FILE_RELOAD_932` | [일본어 Shift JIS로 다시 로드 명령](../../cmd/file/file_reload_932) |
| 4265 | `EEID_FILE_SAVE_932` | [일본어 Shift JIS로 저장 명령](../../cmd/file/file_save_932) |
| 4271 | `EEID_NEW_PASTE_PREFIX` | [새로 만들기 후 따옴표 내 붙여넣기 명령](../../cmd/file/file_new_paste_prefix) |
| 4272 | `EEID_NEW_PASTE_PREFIX_RETURN` | [새 파일, 따옴표와 개행 문자로 붙여넣기 명령](../../cmd/file/file_new_paste_prefix_return) |
| 4279 | `EEID_FILE_RELOAD_DETECT_ALL` | [다시 로드 - 모두 감지 명령](../../cmd/file/file_reload_detect_all) |
| 4281 | `EEID_NEW_CONFIG_POPUP` | [새로 만들기(팝업 메뉴) 명령](../../cmd/file/new_config_popup) |
| 4283 | `EEID_RELOAD_POPUP` | [다시 로드 (팝업 메뉴) 명령](../../cmd/file/reload_popup) |
| 4286 | `EEID_PRINT_PREVIEW` | [인쇄 미리 보기 명령](../../cmd/file/print_preview) |
| 4326 | `EEID_COPY_FILE_PATH` | [경로로 복사 명령](../../cmd/file/copy_file_path) |
| 4327 | `EEID_COPY_FILE_DIR` | [폴더 경로로 복사 명령](../../cmd/file/copy_file_dir) |
| 4329 | `EEID_LOAD_WORKSPACE` | [기본 작업 영역 복원 명령](../../cmd/file/load_workspace) |
| 4330 | `EEID_SAVE_WORKSPACE` | [기본 작업 영역 저장 명령](../../cmd/file/save_workspace) |
| 4331 | `EEID_SAVE_WORKSPACE_EXIT_ALL` | [작업 영역 저장, 저장 후 모두 닫기 명령](../../cmd/file/save_workspace_exit_all) |
| 4332 | `EEID_SAVE_WORKSPACE_QUIT_ALL` | [작업 영역 저장 후 모두 닫기 명령](../../cmd/file/save_workspace_quit_all) |
| 4363 | `EEID_QUIT_ALL` | [저장 없이 모두 닫기 명령](../../cmd/file/quit_all) |
| 4384 | `EEID_CLOSE_ALL_OTHERS` | [나머지 모두 닫기 명령](../../cmd/file/close_all_others) |
| 4438 | `EEID_FILE_RELOAD_BINARY` | [이진 (ASCII 보기)로 다시 로드 명령](../../cmd/file/file_reload_binary) |
| 4439 | `EEID_FILE_RELOAD_HEX` | [이진 (16진수 보기)로 다시 로드 명령](../../cmd/file/file_reload_hex) |
| 4440 | `EEID_FILE_SAVE_BINARY` | [이진 (ASCII 보기)으로 저장 명령](../../cmd/file/file_save_binary) |
| 4441 | `EEID_FILE_SAVE_HEX` | [이진 (16진수 보기)으로 저장 명령](../../cmd/file/file_save_hex) |
| 4450 | `EEID_ERASE_WORKSPACE` | [기본 작업 영역 삭제 명령](../../cmd/file/erase_workspace) |
| 4483 | `EEID_SAVE_UTF16LE_SIGN` | [서명 있는 UTF-16LE로 저장 명령](../../cmd/file/save_utf16le_sign) |
| 4484 | `EEID_SAVE_UTF16LE_NOSIGN` | [서명 없는 UTF-16LE로 저장 명령](../../cmd/file/save_utf16le_nosign) |
| 4485 | `EEID_SAVE_UTF16BE_SIGN` | [서명 있는 UTF-16BE로 저장 명령](../../cmd/file/save_utf16be_sign) |
| 4486 | `EEID_SAVE_UTF16BE_NOSIGN` | [서명 없는 UTF-16BE로 저장 명령](../../cmd/file/save_utf16be_nosign) |
| 4487 | `EEID_SAVE_UTF8_SIGN` | [서명 있는 UTF-8로 저장 명령](../../cmd/file/save_utf8_sign) |
| 4488 | `EEID_SAVE_UTF8_NOSIGN` | [서명 없는 UTF-8로 저장 명령](../../cmd/file/save_utf8_nosign) |
| 4583 | `EEID_MOST_RECENT_CLOSED_FILE` | [가장 최근에 닫은 파일 명령](../../cmd/file/most_recent_closed_file) |
| 4609–4672 | `EEID_FILE_MRU_FILE1 ... + 63` | [최근 문서 목록 명령](../../cmd/file/file_mru_file1) |
| 4800–4863 | `EEID_RECENT_CLOSED_FILE1 ... + 63` | [최근 닫은 파일 명령](../../cmd/file/recent_closed_file1) |
| 4992–5055 | `EEID_FILE_MRU_FOLDER1 ... + 63` | [최근 폴더 목록 명령](../../cmd/file/file_mru_folder1) |
| 6656–6911 | `EEID_FILE_RELOAD_DEFINED ... + 255` | [다시 로드할 인코딩 목록 명령](../../cmd/file/file_reload_defined) |
| 7168–7423 | `EEID_FILE_NEW_CONFIG ... + 255` | [새 구성 목록 명령](../../cmd/file/file_new_config) |
| 7680–7935 | `EEID_FILE_SAVE_DEFINED ... + 255` | [저장할 인코딩 목록 명령](../../cmd/file/file_save_defined) |
| 22784–22847 | `EEID_WORKSPACE_RECENT_FILE1 ... + 63` | [최근 작업 영역 명령](../../cmd/file/workspace_recent_file1) |
| 23246 | `EEID_CLOSE_TAB` | [탭 닫기 명령](../../cmd/file/close_tab) |
| 23250 | `EEID_ADD_TO_FAVORITES` | [즐겨찾기에 추가 명령](../../cmd/file/add_to_favorites) |
| 23279 | `EEID_FILE_VERIFY` | [검증 명령](../../cmd/file/file_verify) |
| 23291 | `EEID_FAST_VIEW_SAVE_DIFF` | [차이 저장 명령](../../cmd/file/fast_view_save_diff) |
| 23292 | `EEID_FAST_VIEW_LOAD_DIFF` | [차이 로드 명령](../../cmd/file/fast_view_load_diff) |
| 23293 | `EEID_FAST_VIEW_DISCARD_DIFF` | [차이 버리기 명령](../../cmd/file/fast_view_discard_diff) |
| 28928 | `EEID_FAVORITE_FILE1` | [즐겨찾기 파일 열기 명령](../../cmd/file/favorite_file1) |

## 편집 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3846 | `EEID_REPEAT_LAST_COMMAND` | [마지막 명령 반복 명령](../../cmd/edit/repeat_last_command) |
| 3848 | `EEID_SELECT_BEGIN_LINES` | [줄 시작 선택 명령](../../cmd/edit/select_begin_lines) |
| 3849 | `EEID_SELECT_END_LINES` | [줄 끝 선택 명령](../../cmd/edit/select_end_lines) |
| 3850 | `EEID_SWITCH_START_END_SELECT` | [시작점과 끝점을 전환 명령](../../cmd/edit/switch_start_end_select) |
| 3858 | `EEID_MOVE_LINE_UP` | [줄 위로 이동 명령](../../cmd/edit/move_line_up) |
| 3859 | `EEID_MOVE_LINE_DOWN` | [줄 아래로 이동 명령](../../cmd/edit/move_line_down) |
| 3879 | `EEID_OUTLINE_SYNC_BAR_TO_GUIDE` | [윤곽 모음 및 윤곽 가이드 동기화 명령](../../cmd/edit/outline_sync_bar_to_guide) |
| 3889 | `EEID_VERTICAL_SELECTION` | [수직 선택 명령](../../cmd/edit/vertical_selection) |
| 3929 | `EEID_FILTER_WORD` | [선택 영역 또는 커서 위치의 단어로 필터 명령](../../cmd/edit/filter_word) |
| 3947 | `EEID_CLEAR_VISIT_HISTORY` | [방문한 링크 내역 삭제 명령](../../cmd/edit/clear_visit_history) |
| 3961 | `EEID_DELETE_COMPLETE` | [완전히 삭제 명령](../../cmd/edit/delete_complete) |
| 3962 | `EEID_DELETE_COLUMN` | [열 삭제 명령](../../cmd/edit/delete_column) |
| 3963 | `EEID_CUT_COLUMN` | [열 잘라내기 명령](../../cmd/edit/cut_column) |
| 3964 | `EEID_COPY_COLUMN` | [열 복사 명령](../../cmd/edit/copy_column) |
| 3974 | `EEID_FILTER_OUT_WORD` | [필터 제외 명령](../../cmd/edit/filter_out_word) |
| 3979 | `EEID_AUTO_COPY` | [자동 복사 명령](../../cmd/edit/auto_copy) |
| 3980 | `EEID_UNDO_ALL` | [모두 실행 취소 명령](../../cmd/edit/undo_all) |
| 3981 | `EEID_REDO_ALL` | [모두 다시 실행 명령](../../cmd/edit/redo_all) |
| 3982 | `EEID_UNDO_HISTORY` | [실행 취소/다시 실행 내역 명령](../../cmd/edit/undo_history) |
| 3983 | `EEID_FILTER_COLUMN` | [열에서 필터링 명령](../../cmd/edit/filter_column) |
| 3990 | `EEID_CSV_VALIDATE` | [구문 검사 명령](../../cmd/edit/csv_validate) |
| 3994 | `EEID_MOVE_COLUMN_RIGHT` | [오른쪽으로 열 이동 명령](../../cmd/edit/move_column_right) |
| 3995 | `EEID_MOVE_COLUMN_LEFT` | [왼쪽으로 열 이동 명령](../../cmd/edit/move_column_left) |
| 4012 | `EEID_FILTER_OUT_COLUMN` | [열에서 필터 제외 명령](../../cmd/edit/filter_out_column) |
| 4025 | `EEID_BOX_EXTEND_RIGHT` | [오른쪽 문자까지 선택 (세로 모드) 명령](../../cmd/edit/box_extend_right) |
| 4026 | `EEID_BOX_EXTEND_LEFT` | [왼쪽 문자까지 선택 (세로 모드) 명령](../../cmd/edit/box_extend_left) |
| 4027 | `EEID_BOX_EXTEND_UP` | [한 줄 위까지 선택 (세로 모드) 명령](../../cmd/edit/box_extend_up) |
| 4028 | `EEID_BOX_EXTEND_DOWN` | [한 줄 아래까지 선택 (세로 모드) 명령](../../cmd/edit/box_extend_down) |
| 4030 | `EEID_CANCEL_TOP_SEL` | [다중 선택에서 상단 선택 취소 명령](../../cmd/edit/cancel_top_sel) |
| 4031 | `EEID_CANCEL_BOTTOM_SEL` | [다중 선택에서 하단 선택 취소 명령](../../cmd/edit/cancel_bottom_sel) |
| 4045 | `EEID_CLIPBOARD_HISTORY` | [클립보드 기록 표시 명령](../../cmd/edit/clipboard_history) |
| 4063 | `EEID_CLEAR_UNDO_REDO_HISTORY` | [모든 실행 취소/다시 실행 기록 지우기 명령](../../cmd/edit/clear_undo_redo_history) |
| 4065 | `EEID_INVERT_SELECTION` | [선택 영역 반전 명령](../../cmd/edit/invert_selection) |
| 4071 | `EEID_PASTE_HTML` | [HTML로 붙여넣기 명령](../../cmd/edit/paste_html) |
| 4075 | `EEID_REPEAT_STEPS` | [단계 반복 명령](../../cmd/edit/repeat_steps) |
| 4113 | `EEID_READ_ONLY` | [읽기 전용 명령](../../cmd/edit/read_only) |
| 4124 | `EEID_EDIT_UNDO` | [실행 취소 명령](../../cmd/edit/edit_undo) |
| 4125 | `EEID_EDIT_REDO` | [다시 실행 명령](../../cmd/edit/edit_redo) |
| 4126 | `EEID_EDIT_CUT` | [잘라내기 명령](../../cmd/edit/edit_cut) |
| 4127 | `EEID_EDIT_COPY` | [복사 명령](../../cmd/edit/edit_copy) |
| 4128 | `EEID_EDIT_COPY_DESELECT` | [복사 및 선택 취소 명령](../../cmd/edit/edit_copy_deselect) |
| 4129 | `EEID_EDIT_PASTE` | [붙여넣기 명령](../../cmd/edit/edit_paste) |
| 4130 | `EEID_EDIT_COPY_PREFIX` | [따옴표 내 복사 명령](../../cmd/edit/edit_copy_prefix) |
| 4131 | `EEID_EDIT_COPY_PREFIX_DESELECT` | [따옴표 내 복사 및 선택 취소 명령](../../cmd/edit/edit_copy_prefix_deselect) |
| 4132 | `EEID_PASTE_PREFIX` | [따옴표 내 붙여넣기 명령](../../cmd/edit/paste_prefix) |
| 4133 | `EEID_PASTE_RETURN` | [개행 문자와 함께 붙여넣기 명령](../../cmd/edit/paste_return) |
| 4134 | `EEID_PASTE_PREFIX_RETURN` | [따옴표 및 개행 문자와 함께 붙여넣기 명령](../../cmd/edit/paste_prefix_return) |
| 4135 | `EEID_DELETE` | [삭제 명령](../../cmd/edit/delete) |
| 4136 | `EEID_EDIT_SELECT_ALL` | [모두 선택 명령](../../cmd/edit/edit_select_all) |
| 4139 | `EEID_JUMP` | [점프 명령](../../cmd/edit/jump) |
| 4140 | `EEID_EDIT_COPY_LINK` | [링크 복사 명령](../../cmd/edit/edit_copy_link) |
| 4141 | `EEID_LINK_OPEN` | [링크 열기 명령](../../cmd/edit/link_open) |
| 4147 | `EEID_TAG_JUMP` | [태그 점프 명령](../../cmd/edit/tag_jump) |
| 4148 | `EEID_CONVERT` | [반각/전각 변환 명령](../../cmd/edit/convert) |
| 4153 | `EEID_SELECT_CHAR` | [문자 선택 명령](../../cmd/edit/select_char) |
| 4154 | `EEID_SELECT_LINE` | [줄 선택 명령](../../cmd/edit/select_line) |
| 4155 | `EEID_SELECT_BOX` | [세로 선택 명령](../../cmd/edit/select_box) |
| 4156 | `EEID_RIGHT` | [오른쪽 문자로 명령](../../cmd/edit/right) |
| 4157 | `EEID_LEFT` | [왼쪽 문자로 명령](../../cmd/edit/left) |
| 4158 | `EEID_RIGHT_WORD` | [오른쪽 단어 명령](../../cmd/edit/right_word) |
| 4159 | `EEID_LEFT_WORD` | [왼쪽 단어 명령](../../cmd/edit/left_word) |
| 4160 | `EEID_UP` | [줄 위로 명령](../../cmd/edit/up) |
| 4161 | `EEID_DOWN` | [줄 아래로 명령](../../cmd/edit/down) |
| 4162 | `EEID_PAGEUP` | [페이지 위로 명령](../../cmd/edit/pageup) |
| 4163 | `EEID_PAGEDOWN` | [페이지 아래로 명령](../../cmd/edit/pagedown) |
| 4164 | `EEID_HOME` | [홈 명령](../../cmd/edit/home) |
| 4165 | `EEID_LOGICAL_HOME` | [논리 홈 명령](../../cmd/edit/logical_home) |
| 4166 | `EEID_END` | [줄의 끝 명령](../../cmd/edit/end) |
| 4167 | `EEID_LOGICAL_END` | [논리 줄의 끝 명령](../../cmd/edit/logical_end) |
| 4168 | `EEID_TOP` | [위쪽 명령](../../cmd/edit/top) |
| 4169 | `EEID_BOTTOM` | [아래쪽 명령](../../cmd/edit/bottom) |
| 4172 | `EEID_SHIFT_RIGHT` | [오른쪽 문자까지 선택 명령](../../cmd/edit/shift_right) |
| 4173 | `EEID_SHIFT_LEFT` | [왼쪽 문자까지 선택 명령](../../cmd/edit/shift_left) |
| 4174 | `EEID_SHIFT_RIGHT_WORD` | [오른쪽 단어까지 선택 명령](../../cmd/edit/shift_right_word) |
| 4175 | `EEID_SHIFT_LEFT_WORD` | [왼쪽 단어까지 선택 명령](../../cmd/edit/shift_left_word) |
| 4176 | `EEID_SHIFT_UP` | [한 줄 위까지 선택 명령](../../cmd/edit/shift_up) |
| 4177 | `EEID_SHIFT_DOWN` | [한 줄 아래까지 선택 명령](../../cmd/edit/shift_down) |
| 4178 | `EEID_SHIFT_PAGEUP` | [한 페이지 위까지 선택 명령](../../cmd/edit/shift_pageup) |
| 4179 | `EEID_SHIFT_PAGEDOWN` | [한 페이지 아래까지 선택 명령](../../cmd/edit/shift_pagedown) |
| 4180 | `EEID_SHIFT_HOME` | [홈까지 선택 명령](../../cmd/edit/shift_home) |
| 4181 | `EEID_SHIFT_LOGICAL_HOME` | [논리 홈까지 선택 명령](../../cmd/edit/shift_logical_home) |
| 4182 | `EEID_SHIFT_END` | [끝까지 선택 명령](../../cmd/edit/shift_end) |
| 4183 | `EEID_SHIFT_LOGICAL_END` | [논리 줄의 끝까지 선택 명령](../../cmd/edit/shift_logical_end) |
| 4184 | `EEID_SHIFT_TOP` | [맨 위까지 선택 명령](../../cmd/edit/shift_top) |
| 4185 | `EEID_SHIFT_BOTTOM` | [맨 아래까지 선택 명령](../../cmd/edit/shift_bottom) |
| 4186 | `EEID_BACK` | [왼쪽 문자 삭제 명령](../../cmd/edit/back) |
| 4187 | `EEID_ESCAPE` | [취소 명령](../../cmd/edit/escape) |
| 4188 | `EEID_TAB` | [탭 삽입/줄 들여쓰기 명령](../../cmd/edit/tab) |
| 4189 | `EEID_SHIFT_TAB` | [반전 탭/줄 내어쓰기 명령](../../cmd/edit/shift_tab) |
| 4190 | `EEID_DELETE_LINE` | [줄 삭제 명령](../../cmd/edit/delete_line) |
| 4191 | `EEID_DELETE_RIGHT_LINE` | [오른쪽 줄 삭제 명령](../../cmd/edit/delete_right_line) |
| 4192 | `EEID_EDIT_COPY_LINE` | [줄 복사 명령](../../cmd/edit/edit_copy_line) |
| 4193 | `EEID_EDIT_CUT_LINE` | [줄 잘라내기 명령](../../cmd/edit/edit_cut_line) |
| 4194 | `EEID_DELETE_WORD` | [단어 삭제 명령](../../cmd/edit/delete_word) |
| 4198 | `EEID_TOGGLE_IME` | [설정/해제 IME 명령 {{win}}](../../cmd/edit/toggle_ime) |
| 4251 | `EEID_SELECT_WORD` | [단어 선택 명령](../../cmd/edit/select_word) |
| 4253 | `EEID_TAB_TO_SPACE` | [문서 탭 해제 명령](../../cmd/edit/tab_to_space) |
| 4262 | `EEID_EDIT_PASTE_ANSI` | [시스템 기본 인코딩으로 붙여넣기 명령](../../cmd/edit/edit_paste_ansi) |
| 4268 | `EEID_NEXT_LOGICAL_LINE` | [다음 논리 줄 명령](../../cmd/edit/next_logical_line) |
| 4269 | `EEID_PREV_LOGICAL_LINE` | [이전 논리 줄 명령](../../cmd/edit/prev_logical_line) |
| 4275 | `EEID_DELETE_RIGHT_WORD` | [오른쪽 단어 삭제 명령](../../cmd/edit/delete_right_word) |
| 4276 | `EEID_NEXT_PAREN` | [일치 괄호/대괄호 찾기 명령](../../cmd/edit/next_paren) |
| 4277 | `EEID_SHIFT_NEXT_PAREN` | [일치 괄호/대괄호 선택 명령](../../cmd/edit/shift_next_paren) |
| 4278 | `EEID_TRIM_RIGHT` | [줄 끝의 공백 삭제 명령](../../cmd/edit/trim_right) |
| 4280 | `EEID_DELETE_LEFT_WORD` | [왼쪽 단어 삭제 명령](../../cmd/edit/delete_left_word) |
| 4292 | `EEID_WINDOW_TOP` | [창 위쪽 명령](../../cmd/edit/window_top) |
| 4293 | `EEID_WINDOW_BOTTOM` | [창 아래쪽 명령](../../cmd/edit/window_bottom) |
| 4294 | `EEID_WINDOW_RIGHT` | [창 오른쪽 명령](../../cmd/edit/window_right) |
| 4295 | `EEID_WINDOW_LEFT` | [창 왼쪽 명령](../../cmd/edit/window_left) |
| 4296 | `EEID_HOME_TEXT` | [홈 또는 텍스트 시작점 명령](../../cmd/edit/home_text) |
| 4297 | `EEID_SHIFT_HOME_TEXT` | [홈 또는 텍스트 시작점까지 선택 명령](../../cmd/edit/shift_home_text) |
| 4302 | `EEID_DELETE_LEFT_LINE` | [왼쪽 줄 삭제 명령](../../cmd/edit/delete_left_line) |
| 4333 | `EEID_LOGICAL_HOME_TEXT` | [논리 홈 또는 텍스트 시작점 명령](../../cmd/edit/logical_home_text) |
| 4334 | `EEID_SHIFT_LOGICAL_HOME_TEXT` | [논리 홈 또는 텍스트 시작점까지 선택 명령](../../cmd/edit/shift_logical_home_text) |
| 4345 | `EEID_MOVE_LAST_EDIT` | [마지막 편집된 위치로 커서 이동 명령](../../cmd/edit/move_last_edit) |
| 4355 | `EEID_SPACE_TO_TAB` | [문서 탭으로 바꾸기 명령](../../cmd/edit/space_to_tab) |
| 4410 | `EEID_OUTLINE_COLLAPSE_ALL` | [모두 축소 명령](../../cmd/edit/outline_collapse_all) |
| 4411 | `EEID_OUTLINE_EXPAND_ALL` | [모두 확장 명령](../../cmd/edit/outline_expand_all) |
| 4412 | `EEID_OUTLINE_TOGGLE_LINE` | [줄 확장/축소 명령](../../cmd/edit/outline_toggle_line) |
| 4413 | `EEID_OUTLINE_COLLAPSE_LINE` | [줄 축소 명령](../../cmd/edit/outline_collapse_line) |
| 4414 | `EEID_OUTLINE_EXPAND_LINE` | [줄 확장 명령](../../cmd/edit/outline_expand_line) |
| 4415 | `EEID_OUTLINE_NEXT_NODE` | [다음 노드 명령](../../cmd/edit/outline_next_node) |
| 4416 | `EEID_OUTLINE_PREV_NODE` | [이전 노드 명령](../../cmd/edit/outline_prev_node) |
| 4417 | `EEID_SHIFT_NEXT_NODE` | [다음 노드까지 선택 명령](../../cmd/edit/shift_next_node) |
| 4418 | `EEID_SHIFT_PREV_NODE` | [이전 노드까지 선택 명령](../../cmd/edit/shift_prev_node) |
| 4419 | `EEID_RESTORE_DELETED` | [삭제된 문자열 복원 명령](../../cmd/edit/restore_deleted) |
| 4437 | `EEID_SELECT_LOGICAL_LINE` | [논리 줄 선택 명령](../../cmd/edit/select_logical_line) |
| 4442 | `EEID_JUMP_NEXT` | [다음으로 점프 명령](../../cmd/edit/jump_next) |
| 4443 | `EEID_JUMP_PREV` | [이전으로 점프 명령](../../cmd/edit/jump_prev) |
| 4444 | `EEID_EDIT_CUT_SEL` | [선택 영역 잘라내기 명령](../../cmd/edit/edit_cut_sel) |
| 4445 | `EEID_EDIT_COPY_SEL` | [선택 영역 복사 명령](../../cmd/edit/edit_copy_sel) |
| 4454 | `EEID_PASTE_HISTORY` | [클립보드 링 순환 명령](../../cmd/edit/paste_history) |
| 4456 | `EEID_NARROWING_TOGGLE` | [좁히기 설정/해제 명령](../../cmd/edit/narrowing_toggle) |
| 4457 | `EEID_NARROWING_ON` | [좁히기 설정 명령](../../cmd/edit/narrowing_on) |
| 4458 | `EEID_NARROWING_OFF` | [좁히기 해제 명령](../../cmd/edit/narrowing_off) |
| 4473 | `EEID_VERTICAL_MODE` | [세로 고정 모드 명령](../../cmd/edit/vertical_mode) |
| 4512 | `EEID_SPELL_TOGGLE` | [맞춤법 확인 명령](../../cmd/edit/spell_toggle) |
| 4513 | `EEID_SPELL_QUOTE` | [인용 줄 맞춤법 확인 명령](../../cmd/edit/spell_quote) |
| 4514 | `EEID_SPELL_SINGLE_QUOTES` | [작은따옴표로 묶인 문자열 맞춤법 확인 명령](../../cmd/edit/spell_single_quotes) |
| 4515 | `EEID_SPELL_DOUBLE_QUOTES` | [큰따옴표로 묶인 문자열 맞춤법 확인 명령](../../cmd/edit/spell_double_quotes) |
| 4516 | `EEID_SPELL_COMMENTS` | [주석의 맞춤법 확인 명령](../../cmd/edit/spell_comments) |
| 4517 | `EEID_SPELL_SCRIPT` | [스크립트의 맞춤법 확인 명령](../../cmd/edit/spell_script) |
| 4518 | `EEID_SPELL_TAGS` | [태그의 맞춤법 확인 명령](../../cmd/edit/spell_tags) |
| 4519 | `EEID_SPELL_HILITE` | [강조 표시 텍스트의 맞춤법 확인 명령](../../cmd/edit/spell_hilite) |
| 4520 | `EEID_SPELL_HYPERLINK` | [하이퍼링크의 맞춤법 확인 명령](../../cmd/edit/spell_hyperlink) |
| 4521 | `EEID_SPELL_REST` | [비지정 텍스트 맞춤법 확인 명령](../../cmd/edit/spell_rest) |
| 4522 | `EEID_SPELL_ALL` | [모든 맞춤법 확인 명령](../../cmd/edit/spell_all) |
| 4554 | `EEID_SPELL_NEXT` | [다음 맞춤법 오류 명령](../../cmd/edit/spell_next) |
| 4555 | `EEID_SPELL_PREV` | [이전 맞춤법 오류 명령](../../cmd/edit/spell_prev) |
| 4560 | `EEID_ADD_TO_MARKERS` | [마커에 추가 명령](../../cmd/edit/add_to_markers) |
| 4591 | `EEID_ADD_REMOVE_MARKER` | [마커에 추가/마커에서 제거 명령](../../cmd/edit/add_remove_markers) |
| 4597 | `EEID_CARET_BACK` | [뒤로 명령](../../cmd/edit/caret_back) |
| 4598 | `EEID_CARET_FORWARD` | [앞으로 명령](../../cmd/edit/caret_forward) |
| 4601 | `EEID_NEXT_TAG` | [일치 태그 찾기 명령](../../cmd/edit/next_tag) |
| 4602 | `EEID_SHIFT_NEXT_TAG` | [일치 태그 선택 명령](../../cmd/edit/shift_next_tag) |
| 8768–8799 | `EEID_SPELL_SUGGEST ... + 31` | [맞춤법 제안 명령](../../cmd/edit/spell_suggest) |
| 8832 | `EEID_OUTLINE_LEVEL_2` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8833 | `EEID_OUTLINE_LEVEL_3` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8834 | `EEID_OUTLINE_LEVEL_4` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8835 | `EEID_OUTLINE_LEVEL_5` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8836 | `EEID_OUTLINE_LEVEL_6` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8837 | `EEID_OUTLINE_LEVEL_7` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8838 | `EEID_OUTLINE_LEVEL_8` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8839 | `EEID_OUTLINE_LEVEL_9` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8840 | `EEID_OUTLINE_LEVEL_10` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8841 | `EEID_OUTLINE_LEVEL_11` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8842 | `EEID_OUTLINE_LEVEL_12` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8843 | `EEID_OUTLINE_LEVEL_13` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8844 | `EEID_OUTLINE_LEVEL_14` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8845 | `EEID_OUTLINE_LEVEL_15` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 8846 | `EEID_OUTLINE_LEVEL_16` | [레벨 2 - 16 명령](../../cmd/edit/outline_level) |
| 22016–22271 | `EEID_SELECT_DICTIONARY ... + 255` | [사전 명령](../../cmd/edit/spell_dictionary) |
| 22848–22911 | `EEID_UNDO_RECENT ... + 63` | [최근 실행 취소 (여러 항목) 명령](../../cmd/edit/undo_recent) |
| 22912–22975 | `EEID_REDO_RECENT ... + 63` | [최근의 다시 실행 (여러 항목) 명령](../../cmd/edit/redo_recent) |
| 23255 | `EEID_MARKDOWN_VIEW` | [Markdown 디자인 보기 명령](../../cmd/edit/markdown_view) |
| 23256 | `EEID_MARKDOWN_PARAGRAPH` | [문단 명령](../../cmd/edit/markdown_paragraph) |
| 23257 | `EEID_MARKDOWN_HEADING1` | [제목 1 명령](../../cmd/edit/markdown_heading1) |
| 23258 | `EEID_MARKDOWN_HEADING2` | [제목 2 명령](../../cmd/edit/markdown_heading2) |
| 23259 | `EEID_MARKDOWN_HEADING3` | [제목 3 명령](../../cmd/edit/markdown_heading3) |
| 23260 | `EEID_MARKDOWN_HEADING4` | [제목 4 명령](../../cmd/edit/markdown_heading4) |
| 23261 | `EEID_MARKDOWN_HEADING5` | [제목 5 명령](../../cmd/edit/markdown_heading5) |
| 23262 | `EEID_MARKDOWN_HEADING6` | [제목 6 명령](../../cmd/edit/markdown_heading6) |
| 23263 | `EEID_MARKDOWN_BLOCKQUOTE` | [인용구 명령](../../cmd/edit/markdown_blockquote) |
| 23264 | `EEID_MARKDOWN_CODEBLOCK` | [코드 블록 명령](../../cmd/edit/markdown_codeblock) |
| 23265 | `EEID_MARKDOWN_NUMBERING` | [번호 매기기 명령](../../cmd/edit/markdown_numbering) |
| 23266 | `EEID_MARKDOWN_BULLETS` | [글머리 기호 명령](../../cmd/edit/markdown_bullets) |
| 23267 | `EEID_MARKDOWN_HR` | [수평선 명령](../../cmd/edit/markdown_hr) |
| 23268 | `EEID_MARKDOWN_LINE_BREAK` | [줄 바꿈 명령](../../cmd/edit/markdown_line_break) |
| 23269 | `EEID_MARKDOWN_BOLD` | [굵게 명령](../../cmd/edit/markdown_bold) |
| 23270 | `EEID_MARKDOWN_ITALIC` | [기울임꼴 명령](../../cmd/edit/markdown_italic) |
| 23271 | `EEID_MARKDOWN_HYPERLINK` | [하이퍼링크 명령](../../cmd/edit/markdown_hyperlink) |
| 23272 | `EEID_MARKDOWN_REMOVE_HYPERLINKS` | [하이퍼링크 제거 명령](../../cmd/edit/markdown_remove_hyperlinks) |
| 23273 | `EEID_MARKDOWN_TABLE` | [표 명령](../../cmd/edit/markdown_table) |
| 23275 | `EEID_MARKDOWN_PREVIEW` | [Markdown/HTML 미리 보기 명령](../../cmd/edit/markdown_preview) |
| 23276 | `EEID_MARKDOWN_CLEAR` | [모든 서식 지우기 명령](../../cmd/edit/markdown_clear) |
| 23277 | `EEID_MARKDOWN_IMAGE` | [이미지 명령](../../cmd/edit/markdown_image) |
| 23278 | `EEID_MARKDOWN_CODE` | [코드 명령](../../cmd/edit/markdown_code) |
| 23289 | `EEID_FAST_VIEW` | [빠른 보기 명령](../../cmd/edit/fast_view) |

## 삽입 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3861 | `EEID_INSERT_MACRON` | [장음 삽입 명령](../../cmd/insert/insert_macron) |
| 3878 | `EEID_INSERT_TAB` | [탭 삽입 명령](../../cmd/insert/insert_tab) |
| 3992 | `EEID_AUTO_FILL` | [자동 채우기/자동 반복 명령](../../cmd/insert/auto_fill) |
| 4108 | `EEID_FILE_INSERT` | [삽입 명령](../../cmd/insert/file_insert) |
| 4137 | `EEID_INSERT_DATE` | [시간 및 날짜 명령](../../cmd/insert/insert_date) |
| 4138 | `EEID_INSERT_DATE_TIME` | [날짜 및 시간 명령](../../cmd/insert/insert_date_time) |
| 4142 | `EEID_INSERT` | [삽입/덮어쓰기 명령](../../cmd/insert/insert) |
| 4145 | `EEID_INSERT_CR` | [CR 삽입 명령](../../cmd/insert/insert_cr) |
| 4146 | `EEID_INSERT_LF` | [LF 삽입 명령](../../cmd/insert/insert_lf) |
| 4195 | `EEID_LINE_OPEN_ABOVE` | [위에 빈 줄 삽입 명령](../../cmd/insert/line_open_above) |
| 4196 | `EEID_LINE_OPEN_BELOW` | [아래에 빈 줄 삽입 명령](../../cmd/insert/line_open_below) |
| 4197 | `EEID_INSERT_CONTROL` | [특수 문자 삽입 명령](../../cmd/insert/insert_control) |
| 4274 | `EEID_INSERT_CR_LF` | [CR+LF 삽입 명령](../../cmd/insert/insert_cr_lf) |
| 4303 | `EEID_INSERT_GRAVE` | [억음 부호 삽입 명령](../../cmd/insert/insert_grave) |
| 4304 | `EEID_INSERT_ACUTE` | [양음 부호 삽입 명령](../../cmd/insert/insert_acute) |
| 4305 | `EEID_INSERT_CIRCUMFLEX` | [곡절 부호 삽입 명령](../../cmd/insert/insert_circumflex) |
| 4306 | `EEID_INSERT_TILDE` | [물결표 삽입 명령](../../cmd/insert/insert_tilde) |
| 4307 | `EEID_INSERT_DIAERESIS` | [분음 부호 삽입 명령](../../cmd/insert/insert_diaeresis) |
| 4308 | `EEID_INSERT_RING_ABOVE` | [링 삽입 명령](../../cmd/insert/insert_ring_above) |
| 4309 | `EEID_INSERT_LIGATURE` | [합자 삽입 명령](../../cmd/insert/insert_ligature) |
| 4310 | `EEID_INSERT_CEDILLA` | [갈고리형 부호 삽입 명령](../../cmd/insert/insert_cedilla) |
| 4311 | `EEID_INSERT_STROKE` | [획 삽입 명령](../../cmd/insert/insert_stroke) |
| 4312 | `EEID_INSERT_INVERTED_QUESTION` | [반전된 물음표 삽입 명령](../../cmd/insert/insert_inverted_question) |
| 4313 | `EEID_INSERT_INVERTED_EXCLAMATION` | [반전된 느낌표 삽입 명령](../../cmd/insert/insert_inverted_exclamation) |
| 4314 | `EEID_INSERT_COPYRIGHT` | [저작권 삽입 명령](../../cmd/insert/insert_copyright) |
| 4315 | `EEID_INSERT_REGISTERED` | [등록 상표 삽입 명령](../../cmd/insert/insert_registered) |
| 4316 | `EEID_INSERT_TRADEMARK` | [상표 삽입 명령](../../cmd/insert/insert_trademark) |
| 4317 | `EEID_INSERT_EURO` | [유로 삽입 명령](../../cmd/insert/insert_euro) |
| 4328 | `EEID_DUPLICATE_LINE` | [줄 복제 명령](../../cmd/insert/duplicate_line) |
| 4369 | `EEID_INSERT_CARON` | [캐론 삽입 명령](../../cmd/insert/insert_caron) |
| 4558 | `EEID_NUMBERING` | [번호 매기기 명령](../../cmd/insert/numbering) |
| 4864–4927 | `EEID_FILE_MRU_INSERT1 ... + 63` | [삽입할 최근 파일 목록 명령](../../cmd/insert/file_mru_insert1) |
| 23294 | `EEID_INSERT_EMOJI` | [이모지 삽입 명령](../../cmd/insert/insert_emoji) |
| 30208–31231 | `EEID_INSERT_SNIPPET1 ... + 1023` | [코드 조각 삽입 명령](../../cmd/insert/insert_snippet1) |

## 변환 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3854 | `EEID_DECODE_PERCENT` | [퍼센트 인코딩을 유니코드로 (현재 인코딩) 명령](../../cmd/convert/decode_percent) |
| 3855 | `EEID_ENCODE_PERCENT` | [유니코드를 퍼센트 인코딩으로 (현재 인코딩) 명령](../../cmd/convert/encode_percent) |
| 3856 | `EEID_DECODE_PERCENT_UTF8` | [퍼센트 인코딩을 유니코드로 (UTF-8) 명령](../../cmd/convert/decode_percent_utf8) |
| 3857 | `EEID_ENCODE_PERCENT_UTF8` | [유니코드를 퍼센트 인코딩으로 (UTF-8) 명령](../../cmd/convert/encode_percent_utf8) |
| 3939 | `EEID_DECODE_BASE64` | [Base64를 일반 텍스트로 (현재 인코딩) 명령](../../cmd/convert/decode_base64) |
| 3940 | `EEID_ENCODE_BASE64` | [일반 텍스트를 Base64로 (현재 인코딩) 명령](../../cmd/convert/encode_base64) |
| 3941 | `EEID_DECODE_BASE64_UTF8` | [Base64를 일반 텍스트로 (UTF-8) 명령](../../cmd/convert/decode_base64_utf8) |
| 3942 | `EEID_ENCODE_BASE64_UTF8` | [일반 텍스트를 Base64로 (UTF-8) 명령](../../cmd/convert/encode_base64_utf8) |
| 3943 | `EEID_DECODE_BASE64_BINARY` | [Base64를 이진 파일로 명령](../../cmd/convert/decode_base64_binary) |
| 3944 | `EEID_ENCODE_BASE64_BINARY` | [이진 파일을 Base64로 명령](../../cmd/convert/encode_base64_binary) |
| 4015 | `EEID_SEL_TRIM_LEFT` | [선행 공백 제거 명령](../../cmd/convert/sel_trim_left) |
| 4016 | `EEID_SEL_TRIM_RIGHT` | [후행 공백 제거 명령](../../cmd/convert/sel_trim_right) |
| 4029 | `EEID_REMOVE_EMPTY_LINES` | [빈 줄 제거 명령](../../cmd/convert/remove_empty_lines) |
| 4053 | `EEID_UNICODE_NORM_FC` | [유니코드 정규화 형식 C(정규 합성) 명령](../../cmd/convert/unicode_norm_fc) |
| 4054 | `EEID_UNICODE_NORM_FD` | [유니코드 정규화 형식 D(정규 분해) 명령](../../cmd/convert/unicode_norm_fd) |
| 4055 | `EEID_UNICODE_NORM_FKC` | [유니코드 정규화 형식 KC(호환 합성) 명령](../../cmd/convert/unicode_norm_fkc) |
| 4056 | `EEID_UNICODE_NORM_FKD` | [유니코드 정규화 형식 KD(호환 분해) 명령](../../cmd/convert/unicode_norm_fkd) |
| 4062 | `EEID_REMOVE_EMPTY_COLUMNS` | [빈 열 제거 명령](../../cmd/convert/remove_empty_columns) |
| 4143 | `EEID_INSERT_CR_WRAP` | [개행 문자 삽입 명령](../../cmd/convert/insert_cr_wrap) |
| 4144 | `EEID_DELETE_CR_WRAP` | [개행 문자 제거 명령](../../cmd/convert/delete_cr_wrap) |
| 4149 | `EEID_MAKE_UPPER` | [대문자로 명령](../../cmd/convert/make_upper) |
| 4150 | `EEID_MAKE_LOWER` | [소문자로 명령](../../cmd/convert/make_lower) |
| 4151 | `EEID_ZEN_TO_HAN` | [반각 명령](../../cmd/convert/zen_to_han) |
| 4152 | `EEID_HAN_TO_ZEN` | [전각 명령](../../cmd/convert/han_to_zen) |
| 4199 | `EEID_RECONVERT` | [다시 변환 명령 {{win}}](../../cmd/convert/reconvert) |
| 4356 | `EEID_TABIFY` | [탭으로 바꾸기 명령](../../cmd/convert/tabify) |
| 4357 | `EEID_UNTABIFY` | [탭 해제 명령](../../cmd/convert/untabify) |
| 4358 | `EEID_INDENT` | [줄 들여쓰기 명령](../../cmd/convert/indent) |
| 4359 | `EEID_UNINDENT` | [줄 내어쓰기 명령](../../cmd/convert/unindent) |
| 4371 | `EEID_EDIT_COMMENT` | [주석 명령](../../cmd/convert/edit_comment) |
| 4372 | `EEID_EDIT_UNCOMMENT` | [주석 취소 명령](../../cmd/convert/edit_uncomment) |
| 4378 | `EEID_JOIN_LINES` | [줄 합치기 명령](../../cmd/convert/join_lines) |
| 4379 | `EEID_SPLIT_LINES` | [줄 나누기 명령](../../cmd/convert/split_lines) |
| 4381 | `EEID_CAPITALIZE` | [첫 글자를 대문자로 명령](../../cmd/convert/capitalize) |
| 4525 | `EEID_ENCODE_HTML_CHAR_REF` | [유니코드를 HTML/XML 숫자 참조로 명령](../../cmd/convert/encode_html_char_ref) |
| 4526 | `EEID_DECODE_HTML_CHAR_REF` | [HTML/XML 문자 참조를 유니코드로 명령](../../cmd/convert/decode_html_char_ref) |
| 4527 | `EEID_ENCODE_UCN` | [유니코드를 유니버설 문자 이름으로 명령](../../cmd/convert/encode_ucn) |
| 4528 | `EEID_DECODE_UCN` | [유니버설 문자 이름을 유니코드로 명령](../../cmd/convert/decode_ucn) |
| 4563 | `EEID_ENCODE_HTML_CHAR_ENTITY_REF` | [유니코드를 HTML 문자 엔터티 참조로 명령](../../cmd/convert/encode_html_char_entity_ref) |
| 23244 | `EEID_FORMAT_DOCUMENT` | [문서 서식 명령](../../cmd/convert/format_document) |
| 23245 | `EEID_FORMAT_SELECTION` | [선택 영역 서식 명령 {{win}}](../../cmd/convert/format_selection) |
| 23280 | `EEID_MARKDOWN_TO_HTML` | [Markdown에서 HTML로 명령](../../cmd/convert/markdown_to_html) |
| 23281 | `EEID_HTML_TO_MARKDOWN` | [HTML에서 Markdown으로 명령](../../cmd/convert/html_to_markdown) |
| 23282 | `EEID_MARKDOWN_TO_TEXT` | [Markdown에서 일반 텍스트로 명령](../../cmd/convert/markdown_to_text) |
| 23283 | `EEID_HTML_TO_TEXT` | [HTML에서 일반 텍스트로 명령](../../cmd/convert/html_to_text) |

## 책갈피 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3851 | `EEID_BOOKMARK_SELECT` | [책갈피된 줄 선택하기 명령](../../cmd/bookmarks/bookmark_select) |
| 3852 | `EEID_BOOKMARK_CUT` | [책갈피된 줄 잘라내기 명령](../../cmd/bookmarks/bookmark_cut) |
| 3853 | `EEID_BOOKMARK_COPY` | [책갈피된 줄 복사하기 명령](../../cmd/bookmarks/bookmark_copy) |
| 3999 | `EEID_BOOKMARK_NEXT_AROUND` | [이 문서의 다음 책갈피(반복) 명령](../../cmd/bookmarks/bookmark_next_around) |
| 4000 | `EEID_BOOKMARK_PREV_AROUND` | [이 문서의 이전 책갈피(반복) 명령](../../cmd/bookmarks/bookmark_prev_around) |
| 4320 | `EEID_BOOKMARK_TOGGLE` | [책갈피 설정/해제 명령](../../cmd/bookmarks/bookmark_toggle) |
| 4321 | `EEID_BOOKMARK_NEXT` | [이 그룹 내 다음 책갈피 명령](../../cmd/bookmarks/bookmark_next) |
| 4322 | `EEID_BOOKMARK_PREV` | [이 그룹 내 이전 책갈피 명령](../../cmd/bookmarks/bookmark_prev) |
| 4323 | `EEID_BOOKMARK_CLEAR` | [이 문서 내 모든 책갈피 지우기 명령](../../cmd/bookmarks/bookmark_clear) |
| 4351 | `EEID_BOOKMARK_NEXT_WITHIN` | [이 문서 내 다음 책갈피 명령](../../cmd/bookmarks/bookmark_next_within) |
| 4352 | `EEID_BOOKMARK_PREV_WITHIN` | [이 문서 내 이전 책갈피 명령](../../cmd/bookmarks/bookmark_prev_within) |
| 4353 | `EEID_BOOKMARK_SET` | [책갈피 설정 명령](../../cmd/bookmarks/bookmark_set) |
| 4354 | `EEID_BOOKMARK_RESET` | [책갈피 해제 명령](../../cmd/bookmarks/bookmark_reset) |
| 4588 | `EEID_BOOKMARK_INVERT` | [이 문서 내의 책갈피 반전 명령](../../cmd/bookmarks/bookmark_invert) |
| 4589 | `EEID_BOOKMARK_DELETE` | [이 문서 내의 책갈피된 줄 삭제 명령](../../cmd/bookmarks/bookmark_delete) |
| 4590 | `EEID_BOOKMARK_EXTRACT` | [이 문서 내의 책갈피된 줄을 새 파일로 추출 명령](../../cmd/bookmarks/bookmark_extract) |
| 4592 | `EEID_BOOKMARK_GROUP_EXTRACT` | [이 그룹 내의 책갈피 설정된 모든 줄을 새 파일로 추출 명령](../../cmd/bookmarks/bookmark_group_extract) |
| 4594 | `EEID_BOOKMARK_GROUP_CLEAR` | [이 그룹의 모든 책갈피 지우기 명령](../../cmd/bookmarks/bookmark_group_clear) |
| 4595 | `EEID_BOOKMARK_GROUP_INVERT` | [이 그룹 내의 책갈피 반전 명령](../../cmd/bookmarks/bookmark_group_invert) |
| 4596 | `EEID_BOOKMARK_GROUP_DELETE` | [이 그룹 내의 책갈피된 줄 삭제 명령](../../cmd/bookmarks/bookmark_group_delete) |
| 23285 | `EEID_BOOKMARK_BAR` | [책갈피 명령](../../cmd/bookmarks/bookmark_bar) |

## 검색 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3904 | `EEID_FILTERBAR_BROWSE_EXP_F` | [필터 형식 찾기 (필터 도구 모음) 명령](../../cmd/search/filterbar_browse_exp_f) |
| 3905 | `EEID_FILTERBAR_REFRESH` | [새로고침 (필터 도구 모음) 명령](../../cmd/search/filterbar_refresh) |
| 3906 | `EEID_FILTERBAR_INCREMENTAL` | [증분 검색 (필터 도구 모음) 명령](../../cmd/search/filterbar_incremental) |
| 3907 | `EEID_FILTERBAR_CASE` | [대/소문자 구분 (필터 도구 모음) 명령](../../cmd/search/filterbar_case) |
| 3908 | `EEID_FILTERBAR_REG_EXP` | [정규식 사용 (필터 도구 모음) 명령](../../cmd/search/filterbar_reg_exp) |
| 3909 | `EEID_FILTERBAR_ESCAPE` | [이스케이프 시퀀스 사용 (필터 도구 모음) 명령](../../cmd/search/filterbar_escape) |
| 3910 | `EEID_FILTERBAR_ONLY_WORD` | [전체 단어 일치 (필터 도구 모음) 명령](../../cmd/search/filterbar_only_word) |
| 3912 | `EEID_FOCUS_FILTER_BAR` | [필터 도구 모음에 포커스 설정 명령](../../cmd/search/focus_filter_bar) |
| 3913 | `EEID_CLOSE_FILTER_BAR` | [필터 도구 모음 닫기 명령](../../cmd/search/close_filter_bar) |
| 3914 | `EEID_FILTERBAR_ABORT` | [중단 (필터 도구 모음) 명령](../../cmd/search/filterbar_abort) |
| 3915 | `EEID_FILTERBAR_LIMIT` | [여러 줄 변경 차단 (필터 도구 모음) 명령](../../cmd/search/filterbar_limit) |
| 3916 | `EEID_FILTERBAR_NEGATIVE` | [네거티브 (필터 도구 모음) 명령](../../cmd/search/filterbar_negative) |
| 3919 | `EEID_FILTERBAR_ADVANCED` | [고급 필터 (필터 도구 모음) 명령](../../cmd/search/filterbar_advanced) |
| 3923 | `EEID_FINDBAR_ADVANCED` | [고급 (찾기 도구 모음) 명령](../../cmd/search/findbar_advanced) |
| 3927 | `EEID_FILTERBAR_BOOKMARK` | [모두 책갈피 (필터 도구 모음) 명령](../../cmd/search/filterbar_bookmark) |
| 3928 | `EEID_FILTERBAR_EXTRACT` | [모든 줄 추출 (필터 도구 모음) 명령](../../cmd/search/filterbar_extract) |
| 3953 | `EEID_QL_SYMBOLS` | [기호 검색 명령 {{win}}](../../cmd/search/ql_symbols) |
| 4004 | `EEID_FILTERBAR_BOOKMARKED_ONLY` | [책갈피되어 있는 줄만 (필터 도구 모음) 명령](../../cmd/search/filterbar_bookmarked_only) |
| 4005 | `EEID_FILTERBAR_UNBOOKMARKED_ONLY` | [책갈피되어 있지 않은 줄만 (필터 도구 모음) 명령](../../cmd/search/filterbar_unbookmarked_only) |
| 4006 | `EEID_FILTERBAR_MATCH_NL` | [개행 문자 일치 (필터 도구 모음) 명령](../../cmd/search/filterbar_match_nl) |
| 4007 | `EEID_FILTERBAR_CR_ONLY` | [CR 만 (필터 도구 모음) 명령](../../cmd/search/filterbar_cr_only) |
| 4008 | `EEID_FILTERBAR_LF_ONLY` | [LF 만 (필터 도구 모음) 명령](../../cmd/search/filterbar_lf_only) |
| 4009 | `EEID_FILTERBAR_CR_LF` | [CR+LF (필터 도구 모음) 명령](../../cmd/search/filterbar_cr_lf) |
| 4010 | `EEID_FILTERBAR_NL_OTHERS` | [기타 (필터 도구 모음) 명령](../../cmd/search/filterbar_nl_others) |
| 4013 | `EEID_FILTERBAR_NUMBER_RANGE` | [번호 범위 사용 (필터 도구 모음) 명령](../../cmd/search/filterbar_number_range) |
| 4014 | `EEID_FINDBAR_NUMBER_RANGE` | [번호 범위 사용 (찾기 도구 모음) 명령](../../cmd/search/findbar_number_range) |
| 4032 | `EEID_FILTERBAR_WHOLE_STRING` | [전체 문자열 일치 (필터 도구 모음) 명령](../../cmd/search/filterbar_whole_string) |
| 4041 | `EEID_EXTRACT_FREQUENT` | [자주 사용하는 문자열 추출 명령](../../cmd/search/extract_frequent) |
| 4049 | `EEID_FIND_LONGEST` | [가장 긴 줄/셀 찾기 명령](../../cmd/search/find_longest) |
| 4050 | `EEID_FIND_SHORTEST` | [비어 있지 않은 가장 짧은 줄/셀 찾기 명령](../../cmd/search/find_shortest) |
| 4064 | `EEID_FIND_EMPTY_OR_SHORTEST` | [가장 짧은 줄/셀 찾기 명령](../../cmd/search/find_empty_or_shortest) |
| 4070 | `EEID_FINDBAR_FIND_DLG` | [<< 찾기 (찾기 도구 모음) 명령](../../cmd/search/findbar_find_dlg) |
| 4084 | `EEID_FILTERBAR_EXTRACT_MATCHES` | [일치하는 문자열 추출 (필터 도구 모음) 명령](../../cmd/search/filterbar_extract_matches) |
| 4086 | `EEID_FILTERBAR_EXTRACT_OPTIONS` | [추출 옵션 (필터 도구 모음) 명령](../../cmd/search/filterbar_extract_options) |
| 4200 | `EEID_EDIT_FIND` | [찾기 명령](../../cmd/search/edit_find) |
| 4201 | `EEID_EDIT_REPLACE` | [바꾸기 명령](../../cmd/search/edit_replace) |
| 4202 | `EEID_EDIT_REPEAT` | [다음 찾기 명령](../../cmd/search/edit_repeat) |
| 4203 | `EEID_EDIT_REPEAT_BACK` | [이전 찾기 명령](../../cmd/search/edit_repeat_back) |
| 4204 | `EEID_FIND_NEXT_WORD` | [다음 단어 찾기 명령](../../cmd/search/find_next_word) |
| 4205 | `EEID_FIND_PREV_WORD` | [이전 단어 찾기 명령](../../cmd/search/find_prev_word) |
| 4206 | `EEID_ERASE_FIND_HILITE` | [찾기 강조 표시 지우기 명령](../../cmd/search/erase_find_hilite) |
| 4207 | `EEID_GREP` | [파일 내 찾기 명령](../../cmd/search/grep) |
| 4325 | `EEID_RETRIEVE_FIND_TEXT` | [찾을 단어 설정 명령](../../cmd/search/retrieve_find_text) |
| 4362 | `EEID_REPLACE_IN_FILES` | [파일 내 바꾸기 명령](../../cmd/search/replace_in_files) |
| 4375 | `EEID_FIND_NEXT_UNICODE` | [다음 경고 문자/유니코드 찾기 명령](../../cmd/search/find_next_unicode) |
| 4376 | `EEID_FIND_PREV_UNICODE` | [이전 경고 문자/유니코드 찾기 명령](../../cmd/search/find_prev_unicode) |
| 4377 | `EEID_ERASE_UNICODE_HILITE` | [유니코드 강조 표시 지우기 명령](../../cmd/search/erase_unicode_hilite) |
| 4446 | `EEID_RETRIEVE_REPLACE_TEXT` | [바꿀 단어 설정 명령](../../cmd/search/retrieve_replace_text) |
| 4447 | `EEID_REPLACE_NEXT` | [다음 바꾸기 명령](../../cmd/search/replace_next) |
| 4565 | `EEID_FOCUS_FIND_BAR` | [찾기 도구 모음으로 포커스 명령](../../cmd/search/focus_find_bar) |
| 4567 | `EEID_FINDBAR_BROWSE_EXP_F` | [찾기 정규식 검색 (찾기 도구 모음) 명령](../../cmd/search/findbar_browse_exp_f) |
| 4568 | `EEID_FINDBAR_BROWSE_EXP_R` | [바꾸기 정규식 검색 (찾기 도구 모음) 명령](../../cmd/search/findbar_browse_exp_r) |
| 4569 | `EEID_FINDBAR_FIND_PREV` | [이전 찾기 (찾기 도구 모음) 명령](../../cmd/search/findbar_find_prev) |
| 4570 | `EEID_FINDBAR_FIND_NEXT` | [다음 찾기 (찾기 도구 모음) 명령](../../cmd/search/findbar_find_next) |
| 4571 | `EEID_FINDBAR_INCREMENTAL` | [증분 검색 (찾기 도구 모음) 명령](../../cmd/search/findbar_incremental) |
| 4572 | `EEID_FINDBAR_OPEN_DOC` | [그룹 내 모든 열린 문서 검색 (찾기 도구 모음) 명령](../../cmd/search/findbar_open_doc) |
| 4573 | `EEID_FINDBAR_CASE` | [대/소문자 구분 (찾기 도구 모음) 명령](../../cmd/search/findbar_case) |
| 4574 | `EEID_FINDBAR_REG_EXP` | [정규식 사용 (찾기 도구 모음) 명령](../../cmd/search/findbar_reg_exp) |
| 4575 | `EEID_FINDBAR_ESCAPE` | [이스케이프 시퀀스 사용 (찾기 도구 모음) 명령](../../cmd/search/findbar_escape) |
| 4576 | `EEID_FINDBAR_ONLY_WORD` | [전체 단어 일치 (찾기 도구 모음) 명령](../../cmd/search/findbar_only_word) |
| 4577 | `EEID_FINDBAR_AROUND` | [처음/끝에서 계속 (찾기 도구 모음) 명령](../../cmd/search/findbar_around) |
| 4578 | `EEID_FINDBAR_COUNT` | [일치 항목 개수 세기 (찾기 도구 모음) 명령](../../cmd/search/findbar_count) |
| 4579 | `EEID_FINDBAR_REPLACE_DLG` | [바꾸기>> (찾기 도구 모음) 명령](../../cmd/search/findbar_replace_dlg) |
| 4580 | `EEID_FINDBAR_SEL_ONLY` | [선택 내에서만 (찾기 도구 모음) 명령](../../cmd/search/findbar_sel_only) |
| 4581 | `EEID_FINDBAR_REPLACE_NEXT` | [다음 바꾸기 (찾기 도구 모음) 명령](../../cmd/search/findbar_replace_next) |
| 4582 | `EEID_FINDBAR_REPLACE_ALL` | [모두 바꾸기 (찾기 도구 모음) 명령](../../cmd/search/findbar_replace_all) |
| 4584 | `EEID_CLOSE_FIND_BAR` | [찾기 도구 모음 닫기 명령](../../cmd/search/close_find_bar) |
| 4603 | `EEID_SELECT_ALL_OCCURRENCES` | [모든 항목 선택 명령](../../cmd/search/select_all_occurrences) |
| 4604 | `EEID_ADD_NEXT_OCCURRENCE` | [다음 항목 추가 명령](../../cmd/search/add_next_occurrence) |
| 4605 | `EEID_ADD_NEXT2_OCCURRENCE` | [두 번째 다음 항목 추가 명령](../../cmd/search/add_next2_occurrence) |
| 23235 | `EEID_FILTERBAR_FUZZY` | [유사 일치 (필터 도구 모음) 명령](../../cmd/search/filterbar_fuzzy) |
| 23236 | `EEID_FINDBAR_FUZZY` | [유사 일치 (찾기 도구 모음) 명령](../../cmd/search/findbar_fuzzy) |
| 23242 | `EEID_GO_TO_DEFINITION` | [정의로 이동 명령 {{win}}](../../cmd/search/go_to_definition) |

## 보기 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3862 | `EEID_ADD_REMOVE_GUIDE` | [사용자 지정 가이드 추가/삭제 명령](../../cmd/view/add_remove_guide) |
| 3863 | `EEID_VIEW_USER_DEFINED_GUIDES` | [사용자 지정 가이드 명령](../../cmd/view/view_user_defined_guides) |
| 3872 | `EEID_OUTLINE_BAR` | [윤곽 모음 명령](../../cmd/view/outline_bar) |
| 3873 | `EEID_OUTLINE_GUIDE` | [윤곽 가이드 명령](../../cmd/view/outline_guide) |
| 3874 | `EEID_OUTLINE_BAR_GUIDE` | [윤곽 모음 및 가이드 전환 명령](../../cmd/view/outline_bar_guide) |
| 3875 | `EEID_OUTLINE_POPUP` | [윤곽 (팝업 메뉴) 명령](../../cmd/view/outline_popup) |
| 3876 | `EEID_RESET_FONT_SIZE` | [글꼴 크기 재설정 명령](../../cmd/view/reset_font_size) |
| 3877 | `EEID_SET_DEFAULT_FONT_SIZE` | [현재 글꼴 크기를 기본값으로 명령](../../cmd/view/set_default_font_size) |
| 3890 | `EEID_SHOW_SV_BAR` | [CSV 도구 모음 명령](../../cmd/view/show_sv_bar) |
| 3911 | `EEID_SHOW_FILTER_BAR` | [필터 도구 모음 명령](../../cmd/view/show_filter_bar) |
| 3949 | `EEID_TOGGLE_OUTPUT_WRAP` | [창에 맞춰 줄 바꿈 (출력 모음) 명령](../../cmd/view/toggle_output_wrap) |
| 3967 | `EEID_SHOW_CELL_BAR` | [셀 도구 모음 명령](../../cmd/view/show_cell_bar) |
| 3968 | `EEID_CELL_BAR_OPTIONS` | [셀 도구 모음 옵션 (팝업 메뉴) 명령](../../cmd/view/cell_bar_options) |
| 3969 | `EEID_CELL_BAR_AUTO_SHOW` | [셀 도구 모음 자동으로 표시/숨기기 명령](../../cmd/view/auto_show_hide_cell_bar) |
| 3970 | `EEID_CELL_BAR_AUTO_FOCUS` | [자동으로 포커스 설정 (셀 도구 모음) 명령](../../cmd/view/auto_set_focus) |
| 3971 | `EEID_CELL_BAR_AUTO_HEIGHT` | [자동으로 높이 조절 (셀 도구 모음) 명령](../../cmd/view/auto_adjust_height) |
| 3997 | `EEID_USE_DIRECT_WRITE` | [DirectWrite 사용 명령 {{win}}](../../cmd/view/use_directwrite) |
| 4011 | `EEID_CLEAR_SAVED_MARKERS` | [저장된 줄에 대한 표식 지우기 명령](../../cmd/view/clear_saved_markers) |
| 4038 | `EEID_TOGGLE_VALIDATION_BAR` | [구문 검사기 명령](../../cmd/view/toggle_validation_bar) |
| 4040 | `EEID_VIEW_ALL_MARKS` | [모든 편집 기호 명령](../../cmd/view/view_all_marks) |
| 4042 | `EEID_MARKER_COUNT_MATCHES` | [마커 일치 개수 카운트 명령](../../cmd/view/marker_count_matches) |
| 4043 | `EEID_MARKER_CLEAR_COUNT` | [마커 일치 개수 카운트 지우기 명령](../../cmd/view/marker_clear_count) |
| 4061 | `EEID_TOGGLE_NOTIFICATIONS` | [알림 표시줄 명령](../../cmd/view/toggle_notifications) |
| 4068 | `EEID_ALL_BASIC_TOOLBARS` | [모든 기본 도구 모음 토글 명령](../../cmd/view/all_basic_toolbars) |
| 4069 | `EEID_ALL_SPECIAL_TOOLBARS` | [모든 특수 도구 모음 토글 명령](../../cmd/view/all_special_toolbars) |
| 4072 | `EEID_MAIN_MENU` | [메인 메뉴 명령 {{win}}](../../cmd/view/main_menu) |
| 4208 | `EEID_WRAP_NONE` | [줄 바꿈 없음 명령](../../cmd/view/wrap_none) |
| 4209 | `EEID_WRAP_BY_CHAR` | [문자에 맞춰 줄 바꿈 명령](../../cmd/view/wrap_by_char) |
| 4210 | `EEID_WRAP_BY_WINDOW` | [창에 맞춰 줄 바꿈 명령](../../cmd/view/wrap_by_window) |
| 4212 | `EEID_VIEW_STATUS_BAR` | [상태 표시줄 명령](../../cmd/view/view_status_bar) |
| 4213 | `EEID_WATCH_CHAR_CODE` | [문자 코드 값 명령](../../cmd/view/watch_char_code) |
| 4218 | `EEID_FONT` | [글꼴 사용자 지정 명령](../../cmd/view/font) |
| 4282 | `EEID_FONT_POPUP` | [글꼴 명령](../../cmd/view/font_popup) |
| 4285 | `EEID_SHOW_PLUGINS_BAR` | [플러그 인 도구 모음 명령](../../cmd/view/show_plugins_bar) |
| 4318 | `EEID_WRAP_BY_PAPER` | [페이지에 맞춰 줄 바꿈 명령](../../cmd/view/wrap_by_paper) |
| 4319 | `EEID_SHOW_TOOLS_BAR` | [도구 도구 모음 명령](../../cmd/view/show_tools_bar) |
| 4340 | `EEID_SHOW_BAR_TITLE` | [도구 모음 제목 보이기 명령](../../cmd/view/show_bar_title) |
| 4341 | `EEID_LOCK_TOOLBARS` | [도구 모음 잠금 명령](../../cmd/view/lock_toolbars) |
| 4370 | `EEID_VIEW_MARKS` | [편집 기호 명령](../../cmd/view/view_marks) |
| 4373 | `EEID_INCREASE_FONT_SIZE` | [글꼴 크기 크게 명령](../../cmd/view/increase_font_size) |
| 4374 | `EEID_DECREASE_FONT_SIZE` | [글꼴 크기 작게 명령](../../cmd/view/decrease_font_size) |
| 4398 | `EEID_SORT_FILE_NAME` | [이름별 정렬 명령](../../cmd/view/sort_file_name) |
| 4399 | `EEID_SORT_TYPE` | [유형별 정렬 명령](../../cmd/view/sort_type) |
| 4400 | `EEID_SORT_MODIFIED` | [수정 순서로 정렬 명령](../../cmd/view/sort_modified) |
| 4401 | `EEID_SORT_ZORDER` | [활성 순서로 정렬 명령](../../cmd/view/sort_zorder) |
| 4402 | `EEID_SORT_ASCENDING` | [오름차순 명령](../../cmd/view/sort_ascending) |
| 4403 | `EEID_SORT_DESCENDING` | [내림차순 명령](../../cmd/view/sort_descending) |
| 4404 | `EEID_AUTO_SORT` | [자동 정렬 명령](../../cmd/view/auto_sort) |
| 4420 | `EEID_VIEW_OUTPUT` | [출력 명령](../../cmd/view/view_output) |
| 4421 | `EEID_SHOW_MACROS_BAR` | [매크로 도구 모음 명령](../../cmd/view/show_macros_bar) |
| 4422 | `EEID_REFRESH_TOOLBARS` | [도구 모음 새로 고침 명령](../../cmd/view/refresh_toolbars) |
| 4448 | `EEID_VIEW_FUNCTION_BAR` | [기능 표시줄 명령](../../cmd/view/view_function_bar) |
| 4449 | `EEID_LARGE_FILE_BAR` | [대용량 파일 컨트롤러 명령](../../cmd/view/large_file_bar) |
| 4452 | `EEID_OUTPUT_CLEAR` | [출력 모음 지우기 명령](../../cmd/view/output_clear) |
| 4453 | `EEID_FULL_SCREEN` | [레이아웃 1 명령](../../cmd/view/full_screen) |
| 4530 | `EEID_VIEW_LINE_NUMBERS` | [줄 번호 명령](../../cmd/view/view_line_numbers) |
| 4531 | `EEID_VIEW_RULER` | [눈금자 명령](../../cmd/view/view_ruler) |
| 4532 | `EEID_VIEW_RETURN` | [개행 문자 명령](../../cmd/view/view_return) |
| 4533 | `EEID_VIEW_EOF` | [EOF 명령](../../cmd/view/view_eof) |
| 4534 | `EEID_VIEW_TAB` | [탭 명령](../../cmd/view/view_tab) |
| 4535 | `EEID_VIEW_SPACE` | [공백 명령](../../cmd/view/view_space) |
| 4536 | `EEID_VIEW_WIDE_SPACE` | [넓은 공백 명령](../../cmd/view/view_wide_space) |
| 4537 | `EEID_VIEW_CR_LF_SEPARATE` | [CR과 LF를 다른 기호로 명령](../../cmd/view/view_cr_lf_separate) |
| 4538 | `EEID_VIEW_CONTROL` | [제어 문자 명령](../../cmd/view/view_control) |
| 4539 | `EEID_VIEW_INDENT_GUIDES` | [들여쓰기 가이드 명령](../../cmd/view/view_indent_guides) |
| 4540 | `EEID_TOGGLE_AUTO_INDENT` | [자동 들여쓰기 명령](../../cmd/view/toggle_auto_indent) |
| 4541 | `EEID_TOGGLE_SPACES_TAB` | [탭 대신 공백 삽입 명령](../../cmd/view/toggle_spaces_tab) |
| 4542 | `EEID_TOGGLE_WRAP_INDENT` | [줄 바꿈 들여쓰기 명령](../../cmd/view/toggle_wrap_indent) |
| 4549 | `EEID_TOGGLE_OUTPUT_SHORTCUTS` | [바로 가기 키 활성화 (출력 모음) 명령](../../cmd/view/toggle_output_shortcuts) |
| 4550 | `EEID_TAB_COLUMN_POPUP` | [탭 열 명령](../../cmd/view/tab_column_popup) |
| 4551 | `EEID_INDENT_COLUMN_POPUP` | [들여쓰기 열 명령](../../cmd/view/indent_column_popup) |
| 4559 | `EEID_SHOW_FIND_BAR` | [찾기 도구 모음 명령](../../cmd/view/show_find_bar) |
| 4561 | `EEID_SHOW_MARKERS_BAR` | [마커 도구 모음 명령](../../cmd/view/show_markers_bar) |
| 4585 | `EEID_MARKER_ENABLE_ALL` | [모든 마커 활성화 명령](../../cmd/view/marker_enable_all) |
| 4586 | `EEID_MARKER_DISABLE_ALL` | [모든 마커 비활성화 명령](../../cmd/view/marker_disable_all) |
| 4587 | `EEID_MARKER_DELETE_ALL` | [모든 마커 삭제 명령](../../cmd/view/marker_delete_all) |
| 4736–4799 | `EEID_MRU_FONT1 ... + 63` | [글꼴 목록 명령](../../cmd/view/mru_font1) |
| 8704 | `EEID_CHARSET_DEFAULT` | [일반 글꼴 명령 {{win}}](../../cmd/view/charset_default) |
| 8705 | `EEID_CHARSET_ARABIC` | [아랍어 글꼴 명령 {{win}}](../../cmd/view/charset_arabic) |
| 8706 | `EEID_CHARSET_BALTIC` | [발트어 글꼴 명령 {{win}}](../../cmd/view/charset_baltic) |
| 8707 | `EEID_CHARSET_CENTRAL_EUROPE` | [중앙 유럽어 글꼴 명령 {{win}}](../../cmd/view/charset_central_europe) |
| 8708 | `EEID_CHARSET_CHINESE_SIMPLIFIED` | [중국어 간체 글꼴 명령 {{win}}](../../cmd/view/charset_chinese_simplified) |
| 8709 | `EEID_CHARSET_CHINESE_TRADITIONAL` | [중국어 번체 글꼴 명령 {{win}}](../../cmd/view/charset_chinese_traditional) |
| 8710 | `EEID_CHARSET_CYRILLIC` | [키릴 자모 글꼴 명령 {{win}}](../../cmd/view/charset_cyrillic) |
| 8711 | `EEID_CHARSET_GREEK` | [그리스어 글꼴 명령 {{win}}](../../cmd/view/charset_greek) |
| 8712 | `EEID_CHARSET_HEBREW` | [히브리어 글꼴 명령 {{win}}](../../cmd/view/charset_hebrew) |
| 8713 | `EEID_CHARSET_JAPANESE` | [일본어 글꼴 명령 {{win}}](../../cmd/view/charset_japanese) |
| 8714 | `EEID_CHARSET_KOREAN` | [한국어 글꼴 명령 {{win}}](../../cmd/view/charset_korean) |
| 8715 | `EEID_CHARSET_THAI` | [태국어 글꼴 명령 {{win}}](../../cmd/view/charset_thai) |
| 8716 | `EEID_CHARSET_TURKISH` | [터키어 글꼴 명령 {{win}}](../../cmd/view/charset_turkish) |
| 8717 | `EEID_CHARSET_VIETNAMESE` | [베트남어 글꼴 명령 {{win}}](../../cmd/view/charset_vietnamese) |
| 8718 | `EEID_CHARSET_WESTERN_EUROPE` | [서 유럽어 글꼴 명령 {{win}}](../../cmd/view/charset_western_europe) |
| 8719 | `EEID_CHARSET_OEM` | [OEM/DOS 글꼴 명령 {{win}}](../../cmd/view/charset_oem) |
| 22592–22607 | `EEID_LAYOUT1 ... + 15` | [레이아웃 명령](../../cmd/view/layout1) |
| 22976–23231 | `EEID_TOOLBAR1 ... + 255` | [도구 모음 토글 명령](../../cmd/view/toolbar1) |
| 23241 | `EEID_TAG_LINKS` | [태그 링크 명령](../../cmd/view/tag_links) |
| 23243 | `EEID_VIEW_WEB` | [웹 브라우저 명령](../../cmd/view/view_web) |
| 23251 | `EEID_SHOW_FAVORITES_BAR` | [즐겨찾기 도구 모음 명령](../../cmd/view/show_favorites_bar) |
| 23274 | `EEID_SHOW_MARKDOWN_BAR` | [Markdown/HTML 도구 모음 명령](../../cmd/view/show_markdown_bar) |
| 23287 | `EEID_SHOW_SNIPPETS_BAR` | [코드 조각 도구 모음 명령](../../cmd/view/show_snippets_bar) |

## CSV 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3880 | `EEID_HEADING_TOGGLE` | [머리글 토글 (틀 고정 또는 고정 해제) 명령](../../cmd/csv/heading_toggle) |
| 3881 | `EEID_HEADING_SET` | [머리글 설정 (틀 고정) 명령](../../cmd/csv/heading_set) |
| 3882 | `EEID_HEADING_RESET` | [열 머리글 0 명령](../../cmd/csv/heading_reset) |
| 3883 | `EEID_CONVERT_TO_FIXED_WIDTH` | [고정 너비 열로 변환 명령](../../cmd/csv/convert_to_fixed_width) |
| 3884 | `EEID_ADD_REMOVE_SEPARATOR` | [구분 기호 추가/제거 명령](../../cmd/csv/add_remove_separator) |
| 3885 | `EEID_AUTO_ADD_SEPARATORS` | [구분 기호 자동 추가 명령](../../cmd/csv/auto_add_separators) |
| 3886 | `EEID_REMOVE_ALL_SEPARATORS` | [모든 구분 기호 제거 명령](../../cmd/csv/remove_all_separators) |
| 3887 | `EEID_INSERT_COLUMN` | [왼쪽에 열 삽입 명령](../../cmd/csv/insert_column) |
| 3888 | `EEID_ADD_COLUMN` | [열 추가 명령](../../cmd/csv/add_column) |
| 3891 | `EEID_CSV_CONVERTER` | [CSV 변환기 명령](../../cmd/csv/csv_converter) |
| 3893 | `EEID_SV_SEP_POPUP` | [열/구분기호 (팝업 메뉴) 명령](../../cmd/csv/sv_sep_popup) |
| 3894 | `EEID_HEADING_1` | [열 머리글 1 명령](../../cmd/csv/heading_1) |
| 3895 | `EEID_HEADING_2` | [열 머리글 2 명령](../../cmd/csv/heading_2) |
| 3896 | `EEID_HEADING_3` | [열 머리글 3 명령](../../cmd/csv/heading_3) |
| 3897 | `EEID_HEADING_4` | [열 머리글 4 명령](../../cmd/csv/heading_4) |
| 3898 | `EEID_HEADING_POPUP` | [제목 (팝업 메뉴) 명령](../../cmd/csv/heading_popup) |
| 3899 | `EEID_SV_POPUP` | [CSV (팝업 메뉴) 명령](../../cmd/csv/sv_popup) |
| 3900 | `EEID_READ_ONLY_HEADINGS` | [열 머리글 읽기 전용 명령](../../cmd/csv/read_only_headings) |
| 3901 | `EEID_ADJUST_COLUMN_VISIBLE` | [구분 기호 위치 조정 (보이는 줄만) 명령](../../cmd/csv/adjust_column_visible) |
| 3902 | `EEID_REMOVE_UNNECESSARY_QUOTES` | [불필요한 따옴표 제거 명령](../../cmd/csv/remove_unnecessary_quotes) |
| 3921 | `EEID_JOIN_CSV` | [CSV 조인 명령](../../cmd/csv/join_csv) |
| 3922 | `EEID_REMOVE_EMBEDDED_NL` | [포함된 개행 문자 제거 명령](../../cmd/csv/remove_embedded_nl) |
| 3930 | `EEID_EXTRACT_COLUMNS` | [열 추출 명령](../../cmd/csv/extract_columns) |
| 3931 | `EEID_SELECT_COLUMN_WITH_HEADINGS` | [머리글 포함 CSV 열 선택 명령](../../cmd/csv/select_column_with_headings) |
| 3959 | `EEID_CSV_CELL_MODE` | [셀 선택 모드 명령](../../cmd/csv/csv_cell_mode) |
| 3960 | `EEID_CSV_EDIT_CELL` | [셀 편집 (셀 선택 모드에서만) 명령](../../cmd/csv/csv_edit_cell) |
| 3965 | `EEID_INSERT_COLUMN_RIGHT` | [오른쪽에 열 삽입 명령](../../cmd/csv/insert_column_right) |
| 3966 | `EEID_ADD_QUOTES` | [모든 셀을 따옴표로 묶기 명령](../../cmd/csv/add_quotes) |
| 3985 | `EEID_HEADER_TOGGLE` | [열 머리글 명령](../../cmd/csv/header_toggle) |
| 3986 | `EEID_HEADER_NUM` | [열 머리글에 1부터 시작하는 숫자 사용 명령](../../cmd/csv/header_num) |
| 3987 | `EEID_HEADER_ALPHA` | [열 머리글에 알파벳 문자 사용 명령](../../cmd/csv/header_alpha) |
| 3988 | `EEID_HEADER_ZERO_BASE` | [열 머리글에 0부터 시작하는 숫자 사용 명령](../../cmd/csv/header_zero_base) |
| 3991 | `EEID_FLASH_FILL` | [빠른 채우기 (셀 선택 모드에서만) 명령](../../cmd/csv/flash_fill) |
| 3993 | `EEID_MAKE_COLUMNS_SAME` | [열 수 맞추기 명령](../../cmd/csv/make_columns_same) |
| 3998 | `EEID_DUPLICATE_COLUMN` | [열 복제 명령](../../cmd/csv/duplicate_column) |
| 4017 | `EEID_RIGHT_EDGE` | [우측 가장자리 (셀 선택 모드에서만) 명령](../../cmd/csv/right_edge) |
| 4018 | `EEID_LEFT_EDGE` | [좌측 가장자리 (셀 선택 모드에서만) 명령](../../cmd/csv/left_edge) |
| 4019 | `EEID_TOP_EDGE` | [상단 가장자리 (셀 선택 모드에서만) 명령](../../cmd/csv/top_edge) |
| 4020 | `EEID_BOTTOM_EDGE` | [하단 가장자리 (셀 선택 모드에서만) 명령](../../cmd/csv/bottom_edge) |
| 4021 | `EEID_SHIFT_RIGHT_EDGE` | [우측 가장자리 확장 (셀 선택 모드에서만) 명령](../../cmd/csv/shift_right_edge) |
| 4022 | `EEID_SHIFT_LEFT_EDGE` | [좌측 가장자리 확장 (셀 선택 모드에서만) 명령](../../cmd/csv/shift_left_edge) |
| 4023 | `EEID_SHIFT_TOP_EDGE` | [상단 가장자리 확장 (셀 선택 모드에서만) 명령](../../cmd/csv/shift_top_edge) |
| 4024 | `EEID_SHIFT_BOTTOM_EDGE` | [하단 가장자리 확장 (셀 선택 모드에서만) 명령](../../cmd/csv/shift_bottom_edge) |
| 4033 | `EEID_CLEAR_CONTENTS` | [내용 지우기 (셀 선택 모드에서만) 명령](../../cmd/csv/clear_contents) |
| 4046 | `EEID_MOVE_COLUMN` | [열 이동/복사 명령](../../cmd/csv/move_column) |
| 4047 | `EEID_COMBINE_COLUMNS` | [열 결합 명령](../../cmd/csv/combine_columns) |
| 4052 | `EEID_RESET_COLUMN_WIDTH` | [열 너비 재설정 명령](../../cmd/csv/reset_column_width) |
| 4057 | `EEID_SPLIT_COLUMN` | [열 분리 명령](../../cmd/csv/split_column) |
| 4060 | `EEID_COMBINE_LINES` | [줄 결합 명령](../../cmd/csv/combine_lines) |
| 4067 | `EEID_CSV_HIDE_QUOTES` | [임시로 따옴표 숨기기 명령](../../cmd/csv/csv_hide_quotes) |
| 4077 | `EEID_CSV_NEXT_CELL` | [다음 셀 (셀 선택 모드에서만) 명령](../../cmd/csv/csv_next_cell) |
| 4078 | `EEID_CSV_PREV_CELL` | [이전 셀 (셀 선택 모드에서만) 명령](../../cmd/csv/csv_prev_cell) |
| 4079 | `EEID_CSV_UP` | [위쪽 셀 (셀 선택 모드에서만) 명령](../../cmd/csv/csv_up) |
| 4080 | `EEID_CSV_DOWN` | [아래쪽 셀 (셀 선택 모드에서만) 명령](../../cmd/csv/csv_down) |
| 4081 | `EEID_PIVOT_TABLE` | [피벗 테이블 명령](../../cmd/csv/pivot_table) |
| 4082 | `EEID_TRANSPOSE` | [행/열 바꾸기 명령](../../cmd/csv/transpose) |
| 4083 | `EEID_UNPIVOT` | [피벗 해제 명령](../../cmd/csv/unpivot) |
| 4087 | `EEID_HIDE_COLUMN` | [열 숨기기 명령](../../cmd/csv/hide_column) |
| 4088 | `EEID_UNHIDE_COLUMN` | [열 숨기기 취소 명령](../../cmd/csv/unhide_column) |
| 4091 | `EEID_ROW_HEADING_RESET` | [행 머리글 0 명령](../../cmd/csv/row_heading_reset) |
| 4092 | `EEID_ROW_HEADING_1` | [행 머리글 1 명령](../../cmd/csv/row_heading_1) |
| 4093 | `EEID_ROW_HEADING_2` | [행 머리글 2 명령](../../cmd/csv/row_heading_2) |
| 4094 | `EEID_ROW_HEADING_3` | [행 머리글 3 명령](../../cmd/csv/row_heading_3) |
| 4095 | `EEID_ROW_HEADING_4` | [행 머리글 4 명령](../../cmd/csv/row_heading_4) |
| 4459 | `EEID_MODE_CSV` | [CSV 모드 명령](../../cmd/csv/mode_csv) |
| 4460 | `EEID_ADJUST_COLUMN` | [구분 기호 위치 조정 (전체 문서) 명령](../../cmd/csv/adjust_column) |
| 4461 | `EEID_SELECT_COLUMN` | [머리글 없이 CSV 열 선택 명령](../../cmd/csv/select_column) |
| 4471 | `EEID_MODE_TSV` | [TSV 모드 명령](../../cmd/csv/mode_tsv) |
| 4472 | `EEID_MODE_NORMAL` | [일반 모드 명령](../../cmd/csv/mode_normal) |
| 4476 | `EEID_MODE_DSV` | [사용자 정의 DSV 모드 명령](../../cmd/csv/mode_dsv) |
| 4489 | `EEID_SELECT_CELL` | [셀 선택 명령](../../cmd/csv/select_cell) |
| 4490 | `EEID_NEXT_CELL` | [다음 셀 명령](../../cmd/csv/next_cell) |
| 4491 | `EEID_PREV_CELL` | [이전 셀 명령](../../cmd/csv/prev_cell) |
| 22528–22591 | `EEID_SV_MODE ... + 63` | [CSV (복수 항목) 명령](../../cmd/csv/sv_mode) |
| 22656–22719 | `EEID_CONVERT_TO_SV ... + 63` | [CSV로 변환 (복수 항목) 명령](../../cmd/csv/convert_to_sv) |
| 23232 | `EEID_ALIGN_LEFT` | [왼쪽 맞춤 명령](../../cmd/csv/align_left) |
| 23233 | `EEID_ALIGN_CENTER` | [가운데 맞춤 명령](../../cmd/csv/align_center) |
| 23234 | `EEID_ALIGN_RIGHT` | [오른쪽 맞춤 명령](../../cmd/csv/align_right) |
| 23239 | `EEID_MANAGE_COLUMNS` | [열 관리 명령](../../cmd/csv/manage_columns) |

## 정렬 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3903 | `EEID_SORT_MULTI` | [고급 정렬 명령](../../cmd/sort/sort_multi) |
| 3917 | `EEID_SORT_LENGTH_A` | [최단 길이부터 최장 길이로 정렬 명령](../../cmd/sort/sort_length_a) |
| 3918 | `EEID_SORT_LENGTH_D` | [최장 길이부터 최단 길이로 정렬 명령](../../cmd/sort/sort_length_d) |
| 3920 | `EEID_DELETE_DUPLICATE_ADVANCED` | [중복된 줄 삭제/책갈피 (고급) 명령](../../cmd/sort/delete_duplicate_advanced) |
| 3945 | `EEID_SORT_WORDS_A` | [최소 단어부터 최대 단어로 정렬 명령](../../cmd/sort/sort_words_a) |
| 3946 | `EEID_SORT_WORDS_D` | [최대 단어부터 최소 단어로 정렬 명령](../../cmd/sort/sort_words_d) |
| 3972 | `EEID_SORT_DATE_A` | [오름차순으로 날짜와 시간 정렬 명령](../../cmd/sort/sort_date_a) |
| 3973 | `EEID_SORT_DATE_D` | [내림차순으로 날짜와 시간 정렬 명령](../../cmd/sort/sort_date_d) |
| 4001 | `EEID_SORT_OCCURRENCE_A` | [발생 횟수 오름차순 정렬 명령](../../cmd/sort/sort_occurrence_a) |
| 4002 | `EEID_SORT_OCCURRENCE_D` | [발생 횟수 내림차순 정렬 명령](../../cmd/sort/sort_occurrence_d) |
| 4003 | `EEID_SORT_RANDOM` | [무작위 정렬 명령](../../cmd/sort/sort_random) |
| 4034 | `EEID_SORT_IPV4_A` | [오름차순으로 IPv4 주소 정렬 명령](../../cmd/sort/sort_ipv4_a) |
| 4035 | `EEID_SORT_IPV4_D` | [내림차순으로 IPv4 주소 정렬 명령](../../cmd/sort/sort_ipv4_d) |
| 4036 | `EEID_SORT_IPV6_A` | [오름차순으로 IPv6 주소 정렬 명령](../../cmd/sort/sort_ipv6_a) |
| 4037 | `EEID_SORT_IPV6_D` | [내림차순으로 IPv6 주소 정렬 명령](../../cmd/sort/sort_ipv6_d) |
| 4039 | `EEID_SORT_REVERSE` | [역순으로 정렬 명령](../../cmd/sort/sort_reverse) |
| 4477 | `EEID_SORT_TEXT_A` | [A부터 Z까지 정렬 명령](../../cmd/sort/sort_text_a) |
| 4478 | `EEID_SORT_TEXT_D` | [Z부터 A까지 정렬 명령](../../cmd/sort/sort_text_d) |
| 4479 | `EEID_SORT_NUM_A` | [오름차순 정렬 명령](../../cmd/sort/sort_num_a) |
| 4480 | `EEID_SORT_NUM_D` | [내림차순 정렬 명령](../../cmd/sort/sort_num_d) |
| 4564 | `EEID_DELETE_DUPLICATE` | [중복된 줄 삭제 명령](../../cmd/sort/delete_duplicate) |
| 23237 | `EEID_SORT_SEL` | [선택 영역의 분할 문자열 정렬/중복 제거 명령](../../cmd/sort/sort_sel) |
| 23238 | `EEID_SORT_COLUMNS` | [열 정렬 명령](../../cmd/sort/sort_columns) |
| 23286 | `EEID_SORT_SIMILARITY` | [유사도로 정렬 명령](../../cmd/sort/sort_similarity) |

## 비교 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3996 | `EEID_COMPARE_GENERATE_REPORT` | [보고서 생성 명령](../../cmd/diff/compare_generate_report) |
| 4048 | `EEID_COMPARE_JUMP_TO_OTHER` | [다른 문서로 이동 명령](../../cmd/diff/compare_jump_to_other) |
| 4085 | `EEID_SPLIT_VIEW_DIRECT` | [분할 보기 명령](../../cmd/diff/split_view_direct) |
| 4089 | `EEID_COMPARE_PREV_CHAR` | [이전 변경된 문자 명령](../../cmd/diff/compare_prev_char) |
| 4090 | `EEID_COMPARE_NEXT_CHAR` | [다음 변경된 문자 명령](../../cmd/diff/compare_next_char) |
| 4492 | `EEID_COMPARE_DIRECT` | [비교 명령](../../cmd/diff/compare_direct) |
| 4493 | `EEID_COMPARE_OPTIONS` | [옵션을 지정하여 비교 명령](../../cmd/diff/compare_options) |
| 4494 | `EEID_COMPARE_RESCAN` | [다시 검사 명령](../../cmd/diff/compare_rescan) |
| 4495 | `EEID_SYNC_SCROLL_DIRECT` | [스크롤링 동기화 명령](../../cmd/diff/sync_scroll_direct) |
| 4496 | `EEID_SYNC_SCROLL_OPTIONS` | [옵션을 지정하여 스크롤링 동기화 명령](../../cmd/diff/sync_scroll_options) |
| 4497 | `EEID_COMPARE_RESET` | [초기화 명령](../../cmd/diff/compare_reset) |
| 4498 | `EEID_IGNORE_LEAD_SPACE` | [선행 공백 무시 명령](../../cmd/diff/ignore_lead_space) |
| 4499 | `EEID_IGNORE_TRAIL_SPACE` | [후행 공백 무시 명령](../../cmd/diff/ignore_trail_space) |
| 4500 | `EEID_IGNORE_EMBEDDED_SPACE` | [포함 공백 무시 명령](../../cmd/diff/ignore_embedded_space) |
| 4501 | `EEID_IGNORE_CASES` | [대/소문자 무시 명령](../../cmd/diff/ignore_cases) |
| 4502 | `EEID_IGNORE_RETURNS` | [개행 문자 무시 명령](../../cmd/diff/ignore_returns) |
| 4503 | `EEID_IGNORE_COMMENT` | [주석 무시 명령](../../cmd/diff/ignore_comment) |
| 4504 | `EEID_IGNORE_ENCODING` | [인코딩 무시 명령](../../cmd/diff/ignore_encoding) |
| 4505 | `EEID_SYNC_VERT` | [세로 스크롤링 동기화 명령](../../cmd/diff/sync_vert) |
| 4506 | `EEID_SYNC_HORZ` | [가로 스크롤링 동기화 명령](../../cmd/diff/sync_horz) |
| 4507 | `EEID_SYNC_CARET` | [커서 위치 동기화 명령](../../cmd/diff/sync_caret) |
| 4508 | `EEID_COMPARE_SAVE_OPTIONS` | [옵션 저장 명령](../../cmd/diff/compare_save_options) |
| 4509 | `EEID_COMPARE_PREV` | [이전 변경 내용 명령](../../cmd/diff/compare_prev) |
| 4510 | `EEID_COMPARE_NEXT` | [다음 변경 내용 명령](../../cmd/diff/compare_next) |
| 4546 | `EEID_SYNC_RESTORE_POS` | [완료 후 창 위치 복원 명령](../../cmd/diff/sync_restore_pos) |
| 4556 | `EEID_COMPARE_PREV_LINE` | [이전 변경된 줄 명령](../../cmd/diff/compare_prev_line) |
| 4557 | `EEID_COMPARE_NEXT_LINE` | [다음 변경된 줄 명령](../../cmd/diff/compare_next_line) |
| 4593 | `EEID_COMPARE_BOOKMARK` | [변경 내용 책갈피 명령](../../cmd/diff/compare_bookmark) |
| 23247 | `EEID_COPY_TO_OTHER` | [다른 문서에 복사 명령](../../cmd/diff/copy_to_other) |
| 23248 | `EEID_COPY_ALL_TO_OTHER` | [다른 문서에 모두 복사 명령](../../cmd/diff/copy_all_to_other) |

## 매크로 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3954 | `EEID_CUSTOMIZE_MACRO_MY_MACROS` | [매크로 사용자 지정 - 내 매크로 명령](../../cmd/macros/customize_macro_my_macros) |
| 3955 | `EEID_CUSTOMIZE_MACRO_OPTIONS` | [매크로 사용자 지정 - 옵션 명령](../../cmd/macros/customize_macro_options) |
| 4066 | `EEID_MACRO_STOP` | [매크로 중지 명령](../../cmd/macros/macro_stop) |
| 4074 | `EEID_MACRO_RUN_CLIPBOARD` | [클립보드 매크로 실행 명령](../../cmd/macros/macro_run_clipboard) |
| 4216 | `EEID_QUICK_MACRO_RECORD` | [매크로 녹화 시작/중지 명령](../../cmd/macros/quick_macro_record) |
| 4217 | `EEID_QUICK_MACRO_RUN` | [매크로 실행 명령](../../cmd/macros/quick_macro_run) |
| 4346 | `EEID_MACRO_SAVE` | [매크로 저장 명령](../../cmd/macros/macro_save) |
| 4347 | `EEID_MACRO_SELECT` | [매크로 선택 명령](../../cmd/macros/macro_select) |
| 4348 | `EEID_MACRO_EDIT` | [매크로 편집 명령](../../cmd/macros/macro_edit) |
| 4349 | `EEID_MACRO_SELECT_THIS` | [이 매크로 선택 명령](../../cmd/macros/macro_select_this) |
| 4350 | `EEID_CUSTOMIZE_MACRO` | [매크로 사용자 지정 명령](../../cmd/macros/customize_macro) |
| 4360 | `EEID_MACRO_HELP` | [매크로 참조 명령](../../cmd/macros/macro_help) |
| 4361 | `EEID_MACRO_HELP_WORD` | [매크로 키워드 찾기 명령](../../cmd/macros/macro_help_word) |
| 4364 | `EEID_MACRO_RUN_OPTIONS` | [임시 옵션으로 매크로 실행 명령](../../cmd/macros/macro_run_options) |
| 9216–10239 | `EEID_MACRO1 ... + 1023` | [매크로 목록 명령](../../cmd/macros/macro1) |

## 도구 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3847 | `EEID_CONFIG_ASSOCIATE` | [구성 연결 명령](../../cmd/tools/configuration_associations) |
| 3860 | `EEID_RESET_ALL` | [모든 설정 초기화 명령](../../cmd/tools/reset_all_settings) |
| 3948 | `EEID_START_WINDOW` | [시작 창 명령](../../cmd/tools/start_window) |
| 3951 | `EEID_QL_COMMANDS` | [명령어 검색 명령](../../cmd/tools/ql_commands) |
| 3952 | `EEID_QL_OPTIONS` | [옵션 검색 명령](../../cmd/tools/ql_options) |
| 4219 | `EEID_CUSTOMIZE` | [현재 구성 속성 명령](../../cmd/tools/customize) |
| 4220 | `EEID_CONFIG_POPUP` | [구성 선택 (팝업 메뉴) 명령](../../cmd/tools/config_popup) |
| 4221 | `EEID_CONFIG` | [구성 정의 명령](../../cmd/tools/config) |
| 4222 | `EEID_COMMON_SETTINGS` | [사용자 지정 명령](../../cmd/tools/common_settings) |
| 4223 | `EEID_FILE_ASSOCIATE` | [EmEditor와 연결 명령 {{win}}](../../cmd/tools/file_associate) |
| 4224 | `EEID_CUSTOMIZE_TOOLBAR` | [도구 모음 사용자 지정 명령](../../cmd/tools/customize_toolbar) |
| 4238 | `EEID_CUSTOMIZE_PLUG_INS` | [플러그 인 사용자 지정 명령](../../cmd/tools/customize_plug_ins) |
| 4267 | `EEID_ALL_COMMANDS` | [모든 명령 명령](../../cmd/tools/all_commands) |
| 4270 | `EEID_ALL_PROP` | [모든 구성 속성 명령](../../cmd/tools/all_prop) |
| 4273 | `EEID_CUSTOMIZE_TRAY` | [트레이 아이콘 사용자 지정 명령 {{win}}](../../cmd/tools/customize_tray) |
| 4301 | `EEID_CONTEXT_MENU` | [상황에 맞는 메뉴 명령](../../cmd/tools/context_menu) |
| 4324 | `EEID_CUSTOMIZE_TOOLS` | [도구 사용자 지정 명령](../../cmd/tools/customize_tools) |
| 4380 | `EEID_IMPORT_EXPORT` | [가져오기 및 내보내기 마법사 명령](../../cmd/tools/import_export) |
| 4429 | `EEID_USER_MENU1` | [사용자 메뉴 (1) 명령](../../cmd/tools/user_menu1) |
| 4430 | `EEID_USER_MENU2` | [사용자 메뉴 (2) 명령](../../cmd/tools/user_menu2) |
| 4431 | `EEID_USER_MENU3` | [사용자 메뉴 (3) 명령](../../cmd/tools/user_menu3) |
| 4432 | `EEID_USER_MENU4` | [사용자 메뉴 (4) 명령](../../cmd/tools/user_menu4) |
| 4433 | `EEID_USER_MENU5` | [사용자 메뉴 (5) 명령](../../cmd/tools/user_menu5) |
| 4434 | `EEID_USER_MENU6` | [사용자 메뉴 (6) 명령](../../cmd/tools/user_menu6) |
| 4435 | `EEID_USER_MENU7` | [사용자 메뉴 (7) 명령](../../cmd/tools/user_menu7) |
| 4436 | `EEID_USER_MENU8` | [사용자 메뉴 (8) 명령](../../cmd/tools/user_menu8) |
| 4451 | `EEID_TERMINATE_TOOL` | [도구 작업 종료 명령](../../cmd/tools/terminate_tool) |
| 4455 | `EEID_CUSTOMIZE_JUMP_LIST` | [점프 목록 사용자 지정 명령 {{win}}](../../cmd/tools/customize_jump_list) |
| 4562 | `EEID_CUSTOMIZE_MARKERS` | [마커 사용자 지정 명령](../../cmd/tools/customize_markers) |
| 4606 | `EEID_SPLIT_TO_FILES` | [파일 분리 명령](../../cmd/tools/split_to_files) |
| 4607 | `EEID_COMBINE_FILES` | [파일 병합 명령](../../cmd/tools/combine_files) |
| 4608 | `EEID_SEARCH_ALL_COMMANDS` | [빠른 실행 명령](../../cmd/tools/search_all_commands) |
| 5120–5375 | `EEID_SELECT_CONFIG ... + 255` | [구성 목록 명령](../../cmd/tools/select_config) |
| 5632–5887 | `EEID_PLUG_IN1 ... + 255` | [플러그 인 목록 명령](../../cmd/tools/plug_in1) |
| 8192–8447 | `EEID_TOOL1 ... + 255` | [도구 목록 명령](../../cmd/tools/tool1) |
| 8960 | `EEID_PROPERTY_MARGIN` | [일반 속성 명령](../../cmd/tools/property_margin) |
| 8961 | `EEID_PROPERTY_SCROLL` | [스크롤 속성 명령](../../cmd/tools/property_scroll) |
| 8962 | `EEID_PROPERTY_FILE` | [파일 속성 명령](../../cmd/tools/property_file) |
| 8963 | `EEID_PROPERTY_BACKUP` | [백업 속성 명령](../../cmd/tools/property_backup) |
| 8964 | `EEID_PROPERTY_AUTO_SAVE` | [자동 저장 속성 명령](../../cmd/tools/property_auto_save) |
| 8966 | `EEID_PROPERTY_KINSOKU` | [줄 바꿈 속성 명령](../../cmd/tools/property_kinsoku) |
| 8967 | `EEID_PROPERTY_FACE` | [줄 바꿈 없음 속성 명령](../../cmd/tools/property_face) |
| 8968 | `EEID_PROPERTY_HILITE` | [강조 표시 (1) 속성 명령](../../cmd/tools/property_hilite) |
| 8969 | `EEID_PROPERTY_COMMENT` | [강조 표시 (2) 속성 명령](../../cmd/tools/property_comment) |
| 8970 | `EEID_PROPERTY_SHOW` | [디스플레이 속성 명령](../../cmd/tools/property_show) |
| 8971 | `EEID_PROPERTY_MARK` | [편집 기호 속성 명령](../../cmd/tools/property_mark) |
| 8972 | `EEID_PROPERTY_PRINT` | [인쇄 속성 명령](../../cmd/tools/property_print) |
| 8973 | `EEID_PROPERTY_LINK` | [링크 속성 명령](../../cmd/tools/property_link) |
| 8974 | `EEID_PROPERTY_KEYBOARD` | [키보드 속성 명령](../../cmd/tools/property_keyboard) |
| 8975 | `EEID_PROPERTY_SPELL` | [맞춤법 확인 속성 명령](../../cmd/tools/property_spell) |
| 8976 | `EEID_PROPERTY_OUTLINE` | [윤곽 속성 명령](../../cmd/tools/property_outline) |
| 8977 | `EEID_PROPERTY_INDENT` | [탭/들여쓰기 속성 명령](../../cmd/tools/property_indent) |
| 8978 | `EEID_PROPERTY_FILE_NEW` | [새 파일 상세 정보 속성 명령](../../cmd/tools/property_file_new) |
| 8979 | `EEID_PROPERTY_FILE_SAVE` | [파일 저장 상세 정보 속성 명령](../../cmd/tools/property_file_save) |
| 8980 | `EEID_PROPERTY_VALIDATION` | [구문 검사 속성 명령](../../cmd/tools/property_validation) |
| 8981 | `EEID_PROPERTY_CHAR_CHECK` | [문자 검사 속성 명령](../../cmd/tools/property_char_check) |
| 8982 | `EEID_PROPERTY_LANGUAGE_SERVER` | [언어 서버 속성 명령](../../cmd/tools/property_language_server) |
| 9040 | `EEID_CUSTOMIZE_FILE` | [파일 사용자 지정 명령](../../cmd/tools/customize_file) |
| 9041 | `EEID_CUSTOMIZE_SEARCH` | [검색 사용자 지정 명령](../../cmd/tools/customize_search) |
| 9042 | `EEID_CUSTOMIZE_HISTORY` | [기록 사용자 지정 명령](../../cmd/tools/customize_history) |
| 9043 | `EEID_CUSTOMIZE_WINDOW` | [창 사용자 지정 명령](../../cmd/tools/customize_window) |
| 9044 | `EEID_CUSTOMIZE_TAB` | [탭 사용자 지정 명령](../../cmd/tools/customize_tab) |
| 9045 | `EEID_CUSTOMIZE_STATUS` | [상태 사용자 지정 명령](../../cmd/tools/customize_status) |
| 9046 | `EEID_CUSTOMIZE_ADVANCED` | [고급 사용자 지정 명령](../../cmd/tools/customize_advanced) |
| 9047 | `EEID_CUSTOMIZE_LANG` | [언어 사용자 지정 명령](../../cmd/tools/customize_lang) |
| 9048 | `EEID_CUSTOMIZE_SHORTCUT` | [바로가기 사용자 지정 명령 {{win}}](../../cmd/tools/customize_shortcut) |
| 9049 | `EEID_CUSTOMIZE_EDIT` | [편집 사용자 지정 명령](../../cmd/tools/customize_edit) |
| 9050 | `EEID_CUSTOMIZE_MARKS` | [편집 기호 사용자 지정 명령](../../cmd/tools/customize_marks) |
| 9051 | `EEID_CUSTOMIZE_VIEW` | [보기 사용자 지정 명령](../../cmd/tools/customize_view) |
| 9052 | `EEID_CUSTOMIZE_MOUSE` | [마우스 사용자 지정 명령](../../cmd/tools/customize_mouse) |
| 9053 | `EEID_CUSTOMIZE_SORT` | [정렬 사용자 지정 명령](../../cmd/tools/customize_sort) |
| 9054 | `EEID_CUSTOMIZE_OUTLINE` | [윤곽 사용자 지정 명령](../../cmd/tools/customize_outline) |
| 9055 | `EEID_CUSTOMIZE_SV` | [CSV 형식 사용자 지정 명령](../../cmd/tools/customize_sv) |
| 9056 | `EEID_CUSTOMIZE_FORMAT` | [형식 사용자 지정 명령](../../cmd/tools/customize_format) |
| 9057 | `EEID_CUSTOMIZE_ACTIVE_STRING` | [활성 문자열 사용자 지정 명령](../../cmd/tools/customize_active_string) |
| 9058 | `EEID_CUSTOMIZE_RENDERING` | [텍스트 렌더링 사용자 지정 명령 {{win}}](../../cmd/tools/customize_rendering) |
| 9059 | `EEID_CUSTOMIZE_WORKSPACE` | [작업 영역 사용자 지정 명령](../../cmd/tools/customize_workspace) |
| 9060 | `EEID_CUSTOMIZE_SYNC` | [동기화 사용자 지정 명령](../../cmd/tools/customize_sync) |
| 9061 | `EEID_CUSTOMIZE_OPTIMIZATION` | [최적화 사용자 지정 명령](../../cmd/tools/customize_optimization) |
| 9062 | `EEID_CUSTOMIZE_VALIDATION` | [구문 검사 사용자 지정 명령](../../cmd/tools/customize_validation) |
| 9063 | `EEID_CUSTOMIZE_NOTIFICATIONS` | [알림 사용자 지정 명령](../../cmd/tools/customize_notifications) |
| 9064 | `EEID_CUSTOMIZE_UPDATE` | [업데이트 사용자 지정 명령](../../cmd/tools/customize_update) |
| 9065 | `EEID_CUSTOMIZE_URI_SCHEMES` | [URI 구성표 사용자 지정 명령](../../cmd/tools/customize_uri_schemes) |
| 9066 | `EEID_CUSTOMIZE_CLIPBOARD` | [클립보드 사용자 지정 명령](../../cmd/tools/customize_clipboard) |
| 9067 | `EEID_CUSTOMIZE_LAYOUTS` | [레이아웃 사용자 지정 명령](../../cmd/tools/customize_layouts) |
| 9068 | `EEID_CUSTOMIZE_CSV_OPTIONS` | [CSV 옵션 사용자 지정 명령](../../cmd/tools/customize_csv_options) |
| 9069 | `EEID_CUSTOMIZE_WEB` | [웹 브라우저 사용자 지정 명령](../../cmd/tools/customize_web) |
| 9070 | `EEID_CUSTOMIZE_HELP` | [도움말 사용자 지정 명령](../../cmd/tools/customize_help) |
| 9072 | `EEID_CUSTOMIZE_FAVORITES` | [즐겨찾기 사용자 지정 명령](../../cmd/tools/customize_favorites) |
| 9075 | `EEID_CUSTOMIZE_MARKDOWN` | [Markdown 사용자 지정 명령](../../cmd/tools/customize_markdown) |
| 9076 | `EEID_CUSTOMIZE_PROXY` | [프록시 사용자 지정 명령 {{win}}](../../cmd/tools/customize_proxy) |
| 9077 | `EEID_CUSTOMIZE_TOOLBAR_OPTIONS` | [도구 모음 옵션 사용자 지정 명령](../../cmd/tools/customize_toolbar_options) |
| 9078 | `EEID_CUSTOMIZE_TOOLBAR_BUTTONS` | [도구 모음 버튼 사용자 지정 명령](../../cmd/tools/customize_toolbar_buttons) |
| 9079 | `EEID_CUSTOMIZE_MENUS` | [메뉴 사용자 지정 명령](../../cmd/tools/customize_menus) |
| 9080 | `EEID_CUSTOMIZE_ENCODINGS` | [파일 인코딩 사용자 지정 명령](../../cmd/tools/customize_encodings) |
| 9081 | `EEID_CUSTOMIZE_SNIPPETS` | [코드 조각 사용자 지정 명령](../../cmd/tools/customize_snippets) |
| 9082 | `EEID_CUSTOMIZE_FAST_VIEW` | [빠른 보기 사용자 지정 명령](../../cmd/tools/customize_fast_view) |

## 창 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3864 | `EEID_SCROLL_TOP` | [맨 위로 스크롤 명령](../../cmd/window/scroll-top) |
| 3865 | `EEID_SCROLL_BOTTOM` | [맨 아래로 스크롤 명령](../../cmd/window/scroll-bottom) |
| 3866 | `EEID_SCROLL_PAGE_UP` | [페이지 위로 스크롤 명령](../../cmd/window/scroll-pageup) |
| 3867 | `EEID_SCROLL_PAGE_DOWN` | [페이지 아래로 스크롤 명령](../../cmd/window/scroll-pagedown) |
| 3868 | `EEID_SCROLL_PAGE_LEFT` | [페이지 왼쪽으로 스크롤 명령](../../cmd/window/scroll-pageleft) |
| 3869 | `EEID_SCROLL_PAGE_RIGHT` | [페이지 오른쪽으로 스크롤 명령](../../cmd/window/scroll-pageright) |
| 3870 | `EEID_SCROLL_LEFT_EDGE` | [왼쪽 끝으로 스크롤 명령](../../cmd/window/scroll_left_edge) |
| 3871 | `EEID_SCROLL_RIGHT_EDGE` | [오른쪽 끝으로 스크롤 명령](../../cmd/window/scroll_right_edge) |
| 3975 | `EEID_MINIMAP_TOGGLE` | [미니맵 명령](../../cmd/window/minimap_toggle) |
| 3976 | `EEID_MINIMAP_ZOOM_IN` | [미니맵 줌 인 명령](../../cmd/window/minimap_zoom_in) |
| 3977 | `EEID_MINIMAP_ZOOM_OUT` | [미니맵 줌 아웃 명령](../../cmd/window/minimap_zoom_out) |
| 3978 | `EEID_MINIMAP_ENTIRE_MAP` | [전체 미니맵 표시 명령](../../cmd/window/minimap_entire_map) |
| 3989 | `EEID_SCROLL_MARKS_TOGGLE` | [세로 스크롤 막대의 마커 토글 명령](../../cmd/window/scroll_marks_toggle) |
| 4044 | `EEID_MINIMAP_HOVER` | [가리킬 때 미니맵 표시 명령](../../cmd/window/minimap_hover) |
| 4170 | `EEID_SCROLL_UP` | [줄 스크롤 위 명령](../../cmd/window/scroll_up) |
| 4171 | `EEID_SCROLL_DOWN` | [줄 스크롤 아래 명령](../../cmd/window/scroll_down) |
| 4214 | `EEID_NEXT_PANE` | [다음 창 명령](../../cmd/window/next_pane) |
| 4215 | `EEID_PREV_PANE` | [이전 창 명령](../../cmd/window/prev_pane) |
| 4239 | `EEID_WINDOW_ALWAYS_TOP` | [항상 위 명령](../../cmd/window/window_always_top) |
| 4240 | `EEID_WINDOW_SPLIT` | [분할 명령](../../cmd/window/window_split) |
| 4241 | `EEID_WINDOW_CASCADE` | [계단식 창 명령](../../cmd/window/window_cascade) |
| 4242 | `EEID_WINDOW_TILE_HORZ` | [창 가로 바둑판식 배열 명령](../../cmd/window/window_tile_horz) |
| 4243 | `EEID_WINDOW_TILE_VERT` | [창 세로 바둑판식 배열 명령](../../cmd/window/window_tile_vert) |
| 4244 | `EEID_WINDOW_MINIMIZE_ALL` | [모두 최소화 명령](../../cmd/window/window_minimize_all) |
| 4245 | `EEID_NEXT_WINDOW` | [다음 명령](../../cmd/window/next_window) |
| 4246 | `EEID_PREV_WINDOW` | [이전 명령](../../cmd/window/prev_window) |
| 4284 | `EEID_DELETE_PANES` | [분할 제거 명령](../../cmd/window/window_delete_panes) |
| 4299 | `EEID_WINDOW_SPLIT_HORZ` | [가로 분할 명령](../../cmd/window/window_split_horz) |
| 4300 | `EEID_WINDOW_SPLIT_VERT` | [세로 분할 명령](../../cmd/window/window_split_vert) |
| 4335 | `EEID_WINDOW_SPLIT_HORZ_FIX` | [가로 분할 후 위치 고정 명령](../../cmd/window/window_split_horz_fix) |
| 4336 | `EEID_WINDOW_SPLIT_VERT_FIX` | [세로 분할 후 위치 고정 명령](../../cmd/window/window_split_vert_fix) |
| 4342 | `EEID_WINDOW_COMBINE` | [탭 활성화 명령](../../cmd/window/window_combine) |
| 4343 | `EEID_WINDOW_ALWAYS_TOP_ON` | [항상 위 - 켜짐 명령](../../cmd/window/window_always_top_on) |
| 4344 | `EEID_WINDOW_ALWAYS_TOP_OFF` | [항상 위 - 꺼짐 명령](../../cmd/window/window_always_top_off) |
| 4382 | `EEID_WINDOW_MOVE_NEXT` | [다음 이동 명령](../../cmd/window/window_move_next) |
| 4383 | `EEID_WINDOW_MOVE_PREV` | [이전 이동 명령](../../cmd/window/window_move_prev) |
| 4385 | `EEID_WINDOW_SPLIT_HORZ_TOGGLE` | [가로 분할 설정/해제 명령](../../cmd/window/window_split_horz_toggle) |
| 4386 | `EEID_WINDOW_SPLIT_VERT_TOGGLE` | [세로 분할 설정/해제 명령](../../cmd/window/window_split_vert_toggle) |
| 4387 | `EEID_GROUP_CLOSE_ALL` | [그룹 닫기 명령](../../cmd/window/group_close_all) |
| 4388 | `EEID_GROUP_CLOSE_OTHERS` | [그룹 내 모든 기타 닫기 명령](../../cmd/window/group_close_others) |
| 4389 | `EEID_GROUP_CLOSE_LEFT` | [그룹 내 모든 왼쪽 닫기 명령](../../cmd/window/group_close_left) |
| 4390 | `EEID_GROUP_CLOSE_RIGHT` | [그룹 내 모든 오른쪽 닫기 명령](../../cmd/window/group_close_right) |
| 4391 | `EEID_NEW_GROUP` | [새 그룹 명령](../../cmd/window/new_group) |
| 4392 | `EEID_NEW_GROUP_MINIMIZE` | [새 최소화 그룹 명령](../../cmd/window/new_group_minimize) |
| 4393 | `EEID_NEW_GROUP_CASCADE` | [새 계단식 배열 그룹 명령](../../cmd/window/new_group_cascade) |
| 4394 | `EEID_NEW_GROUP_HORZ` | [새 가로 그룹 명령](../../cmd/window/new_group_horz) |
| 4395 | `EEID_NEW_GROUP_VERT` | [새 세로 그룹 명령](../../cmd/window/new_group_vert) |
| 4396 | `EEID_MOVE_PREV_GROUP` | [이전 그룹으로 이동 명령](../../cmd/window/move_prev_group) |
| 4397 | `EEID_MOVE_NEXT_GROUP` | [다음 그룹으로 이동 명령](../../cmd/window/move_next_group) |
| 4406 | `EEID_RESTORE_POS` | [창 위치 복원 명령](../../cmd/window/restore_pos) |
| 4407 | `EEID_WINDOW_COMBINE_ON` | [탭 활성화 - 켜짐 명령](../../cmd/window/window_combine_on) |
| 4408 | `EEID_WINDOW_COMBINE_OFF` | [탭 활성화 - 꺼짐 명령](../../cmd/window/window_combine_off) |
| 4409 | `EEID_ACTIVE_PANE` | [활성 창 명령](../../cmd/window/active_pane) |
| 4425 | `EEID_FOCUS_LEFT_BAR` | [왼쪽 사용자 지정 모음 명령](../../cmd/window/left_custom_bar) |
| 4426 | `EEID_FOCUS_TOP_BAR` | [위쪽 사용자 지정 모음 명령](../../cmd/window/top_custom_bar) |
| 4427 | `EEID_FOCUS_RIGHT_BAR` | [오른쪽 사용자 지정 모음 명령](../../cmd/window/right_custom_bar) |
| 4428 | `EEID_FOCUS_BOTTOM_BAR` | [아래쪽 사용자 지정 모음 명령](../../cmd/window/bottom_custom_bar) |
| 4474 | `EEID_WINDOW_SCROLL_LEFT` | [왼쪽으로 스크롤 명령](../../cmd/window/scroll_left) |
| 4475 | `EEID_WINDOW_SCROLL_RIGHT` | [오른쪽으로 스크롤 명령](../../cmd/window/scroll_right) |
| 4523 | `EEID_SYNC_HORZ_SCROLL_SPLIT` | [분할 시 가로 스크롤링 동기화 명령](../../cmd/window/sync_horz_scroll_split) |
| 4524 | `EEID_SYNC_VERT_SCROLL_SPLIT` | [분할 시 세로 스크롤링 동기화 명령](../../cmd/window/sync_vert_scroll_split) |
| 4543 | `EEID_RESTORE_COMBINED_POS` | [탭 창 위치 복원 명령](../../cmd/window/restore_combined_pos) |
| 4544 | `EEID_NEXT_ZORDER_DOC` | [마지막으로 액세스한 문서 명령](../../cmd/window/next_zorder_doc) |
| 4545 | `EEID_PREV_ZORDER_DOC` | [가장 오래전에 액세스한 문서 명령](../../cmd/window/prev_zorder_doc) |
| 4547 | `EEID_RIGHT_DOC` | [오른쪽 문서 명령](../../cmd/window/right_doc) |
| 4548 | `EEID_LEFT_DOC` | [왼쪽 문서 명령](../../cmd/window/left_doc) |
| 4552 | `EEID_NEXT_PANE_OR_BAR` | [다음 창 또는 사용자 지정 모음 명령](../../cmd/window/next_pane_or_bar) |
| 4553 | `EEID_PREV_PANE_OR_BAR` | [이전 창 또는 사용자 지정 모음 명령](../../cmd/window/prev_pane_or_bar) |
| 5376–5631 | `EEID_WINDOW_MENU ... + 255` | [문서 목록 명령](../../cmd/window/window_menu) |
| 23284 | `EEID_PANE_MENU` | [사용자 지정 모음 옵션 명령](../../cmd/window/pane_menu) |

## AI 범주 (ChatAI 플러그 인)

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 8983 | `EEID_PROPERTY_AI_ASSIST` | [AI 지원 속성 명령](../../cmd/ai/property_ai_assist) |
| 9071 | `EEID_CUSTOMIZE_AI` | [AI 옵션 사용자 지정 명령](../../cmd/ai/customize_ai) |
| 9073 | `EEID_CUSTOMIZE_AI_LIST` | [AI 프롬프트 사용자 지정 명령](../../cmd/ai/customize_ai_list) |
| 23252 | `EEID_NEW_PROMPT` | [새 프롬프트 명령](../../cmd/ai/new_prompt) |
| 23253 | `EEID_SHOW_AI_BAR` | [AI 도구 모음 명령](../../cmd/ai/show_ai_bar) |
| 23254 | `EEID_VIEW_CHAT_AI` | [AI와 채팅 명령](../../cmd/ai/view_chat_ai) |
| 23288 | `EEID_AI_ASSISTED_WRITING` | [AI 보조 글쓰기 명령](../../cmd/ai/ai_assisted_writing) |
| 29184–30207 | `EEID_AI_ITEM1 ... + 1023` | [AI 프롬프트 명령](../../cmd/ai/ai_item1) |

## 도움말 범주

| 번호 | 상수 | 명령 |
| ---: | --- | --- |
| 3844 | `EEID_HELP_DOWNGRADE` | [다운그레이드 명령](../../cmd/help/downgrade) |
| 3845 | `EEID_HELP_UPGRADE` | [업그레이드 명령](../../cmd/help/upgrade) |
| 3932 | `EEID_HELP_INTERNET` | [온라인 도움말 명령 {{win}}](../../cmd/help/help_internet) |
| 3933 | `EEID_HELP_LOCAL` | [로컬 도움말 명령 {{win}}](../../cmd/help/help_local) |
| 4058 | `EEID_SEND_FEEDBACK` | [피드백 전송 명령](../../cmd/help/send_feedback) |
| 4059 | `EEID_WRITE_REVIEW` | [리뷰 작성 명령](../../cmd/help/write_review) |
| 4247 | `EEID_HELP_FINDER` | [도움말 항목 검색 명령](../../cmd/help/help_finder) |
| 4248 | `EEID_HELP_REGIST` | [구매 방법 명령](../../cmd/help/help_regist) |
| 4249 | `EEID_WEB_HOME` | [EmEditor 홈페이지 가기 명령](../../cmd/help/web_home) |
| 4250 | `EEID_APP_ABOUT` | [EmEditor 소개 명령](../../cmd/help/app_about) |
| 4298 | `EEID_KEYBOARD_MAP` | [키보드 맵 명령](../../cmd/help/keyboard_map) |
| 4481 | `EEID_CHECK_UPDATES` | [업데이트 확인 명령](../../cmd/help/check_updates) |
| 4482 | `EEID_CUSTOMIZE_UPDATE_CHECKER` | [업데이트 확인 사용자 지정 명령](../../cmd/help/customize_update_checker) |
| 23249 | `EEID_HELP_REGISTRATION_INFO` | [등록 정보 명령](../../cmd/help/registration_info) |
