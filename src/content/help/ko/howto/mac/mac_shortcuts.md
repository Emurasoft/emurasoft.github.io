# EmEditor for Mac의 바로 가기 키

EmEditor for Mac에는 두 가지 기본 바로 가기 키 세트가 있습니다.

- **Mac 기본값**은 macOS의 규칙을 따릅니다. Ctrl을 사용하는 Windows 바로 가기 키는 대개 같은 키에 ⌘ (Command)를 사용하는 키가 되며, macOS에 고유한 키가 있는 명령에는 그 키를 사용합니다: **다시 실행**은 ⇧⌘Z, **다음 찾기**는 ⌘G, **바꾸기**는 ⌥⌘F, **줄로 이동**은 ⌘L. 커서 키는 다른 Mac 앱과 같이 작동합니다. 다른 세트를 선택하지 않으면 이 세트가 사용됩니다.
- **Windows 스타일**은 Mac에서 가능한 한 EmEditor for Windows의 바로 가기 키를 유지합니다: Ctrl은 ⌘, Alt는 ⌥ (Option)가 되고, Shift는 ⇧ 그대로입니다. 기능 키, Home, End, Page Up, Page Down은 Windows와 같이 작동합니다.

이 도움말의 명령 페이지에서는 Windows 바로 가기 키를 **기본 바로 가기 키**로, **Mac 기본값** 세트의 바로 가기 키를 **기본 바로 가기 키 (Mac)** 항목으로 표시합니다. 아래 [표](#all-default-shortcuts)에 두 세트가 모두 나열되어 있습니다.

## 기호

기호 | 키
--|--
⌘ | Command
⌥ | Option
⇧ | Shift
⌃ | Control
⌫ | Delete (백스페이스)
⌦ | Forward Delete (해당 키가 없는 키보드에서는 Fn+Delete)
↩ | Return
⇥ | Tab
← → ↑ ↓ | 화살표 키

## 세트를 선택하려면

- 시작 창의 **바로 가기 키** 목록에서 **Mac 기본값** 또는 **Windows 스타일**을 선택합니다. 이렇게 하면 모든 구성의 바로 가기 키가 해당 세트로 재설정됩니다. 변경한 바로 가기 키가 없어지는 경우 EmEditor가 먼저 묻습니다.
- 한 구성만 변경하려면 구성 속성의 [**키보드** 페이지](../../dlg/properties/keyboard/index)를 열고 **재설정**을 클릭한 다음 **Mac 기본값** 또는 **Windows 스타일**을 선택합니다.

구성의 바로 가기 키가 세트와 다르면 시작 창에서 세트 이름 뒤에 **(수정됨)** 표시가 나타됩니다.

Windows와 마찬가지로 구성 속성의 **키보드** 페이지에서 모든 명령의 바로 가기 키를 변경할 수 있습니다. **도움말** 메뉴의 **키보드 맵**에는 현재 적용 중인 바로 가기 키가 나열됩니다.

## 참고

- **macOS가 사용하는 바로 가기 키.** 어느 세트도 ⌘Tab, ⌘\`, ⌘Space, ⌃Space, ⇧⌘Q, ⌃⌘Q, ⌥⌘D, ⌃⌘D, 스크린샷 키(⇧⌘3, ⇧⌘4, ⇧⌘5), 또는 ⌃와 화살표 키(Mission Control)를 사용하지 않습니다. ⌘Q는 항상 EmEditor를 종료합니다.
- **Windows 스타일이 macOS에서 가져오는 바로 가기 키.** **Windows 스타일**에서는 ⌘H가 **EmEditor 가리기** 대신 **바꾸기**, ⌘M이 **최소화** 대신 **다음 틀린 맞춤법**, ⌘.가 **일치 태그**입니다. EmEditor는 세트를 적용하기 전에 이러한 바로 가기 키를 나열합니다.
- **Option과 문자 키는 문자를 입력합니다.** Mac에서 ⌥와 문자, 숫자 또는 문장 부호 키를 함께 누르면 문자가 입력됩니다(⌥2는 ™를 입력). 따라서 Alt와 이러한 키를 사용하는 Windows 바로 가기 키는 두 세트 모두에서 ⌥⌘을 사용합니다: Alt+N(**번호 매기기**)은 ⌥⌘N입니다.
- **기능 키.** Mac 노트북에서는 Fn을 누르고 있거나 시스템 설정에서 변경하지 않으면 F1~F12가 밝기, 음량, 미디어를 제어합니다. 자주 사용하는 명령에는 **Mac 기본값** 세트에 ⌘를 사용하는 바로 가기 키도 있습니다. macOS에서 F11은 기본적으로 **데스크탑 보기**이므로, **레이아웃 1**의 F11은 시스템 설정에서 키를 해제한 후에만 작동합니다.
- **악센트 문자.** macOS에서는 ⌥(양음 악센트는 ⌥E 다음에 문자)나 문자 키를 길게 눌러 악센트와 특수 문자를 입력하므로, **Mac 기본값** 세트에는 이러한 문자를 삽입하는 명령의 바로 가기 키가 없습니다.
- **Emacs 스타일 키.** ⌃A, ⌃E, ⌃F, ⌃B, ⌃N, ⌃P, ⌃D, ⌃H 및 macOS 텍스트 시스템의 기타 키가 편집기에서 작동합니다.
- **다른 언어의 키보드.** macOS는 ⌘], ⌘; 처럼 문장 부호 키를 사용하는 바로 가기 키를 사용자의 키보드 레이아웃에 있는 키로 옮깁니다.

## 모든 기본 바로 가기 키 {#all-default-shortcuts}

**Mac 기본값**과 **Windows 스타일**은 EmEditor for Mac의 두 세트입니다. 마지막 열에는 비교를 위해 EmEditor for Windows의 바로 가기 키가 표시됩니다. 한 명령에 바로 가기 키가 여러 개이면 쉼표로 구분됩니다.

### 파일

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[새 텍스트](../../cmd/file/file_new) | ⌘N | ⌘N | CTRL+N
[열기](../../cmd/file/file_open) | ⌘O | ⌘O | CTRL+O
[저장](../../cmd/file/file_save) | ⌘S | ⌘S | CTRL+S
[저장 후 닫기](../../cmd/file/file_save_exit) | ⌃⌘W | ⌘E | CTRL+E
[저장 후 모두 닫기](../../cmd/file/save_exit_all) | ⌃⌥⌘W | ⇧⌘E | CTRL+SHIFT+E
[닫기](../../cmd/file/app_exit) | ⌘W | ⌘W, ⌘F4 | CTRL+F4 또는 CTRL+W
[모두 닫기](../../cmd/file/exit_all) | ⌥⌘W | ⌥⌘W | ALT+SHIFT+X
[가장 최근에 닫은 파일](../../cmd/file/most_recent_closed_file) | ⇧⌘T | ⇧⌘T | CTRL + SHIFT + T
[인쇄](../../cmd/file/file_print) | ⌘P | ⌘P | CTRL+P
[기본 작업 영역 저장](../../cmd/file/save_workspace) | ⌃⌘S | ⇧⌘0 | CTRL+SHIFT+0
[기본 작업 영역 복원](../../cmd/file/load_workspace) | ⌥⌘0 | ⌥⌘0 | ALT+0

### 편집

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[실행 취소](../../cmd/edit/edit_undo) | ⌘Z | ⌘Z | CTRL+Z 또는 ALT+BACKSPACE
[다시 실행](../../cmd/edit/edit_redo) | ⇧⌘Z | ⌘Y | CTRL+Y
[잘라내기](../../cmd/edit/edit_cut) | ⌘X | ⌘X, ⇧⌦ | CTRL+X 또는 SHIFT+DELETE
[복사](../../cmd/edit/edit_copy) | ⌘C | ⌘C, ⌘Insert | CTRL+C 또는 CTRL+INSERT
[붙여넣기](../../cmd/edit/edit_paste) | ⌘V | ⌘V, ⇧Insert | CTRL+V 또는 Shift+Insert
[클립보드 기록 표시](../../cmd/edit/clipboard_history) | ⇧⌘V | ⇧⌘V, ⇧⌘Insert | CTRL+SHIFT+V, CTRL+SHIFT+INSERT
[시스템 기본 인코딩으로 붙여넣기](../../cmd/edit/edit_paste_ansi) | 없음 | 없음 | ALT+CTRL+V
[개행 문자와 함께 붙여넣기](../../cmd/edit/paste_return) | ⌘J | ⌘J | CTRL+J
[따옴표 내 복사 및 선택 취소](../../cmd/edit/edit_copy_prefix_deselect) | ⌥⌘C | ⌥⌘C | CTRL+SHIFT+Q
[줄 잘라내기](../../cmd/edit/edit_cut_line) | ⌥⌘X | ⌘L | CTRL+L
[줄 삭제](../../cmd/edit/delete_line) | ⇧⌘L | ⇧⌘L | CTRL+SHIFT+L
[줄 복제](../../cmd/insert/duplicate_line) | ⌥⇧⌘↓ | ⇧⌘Y | CTRL+SHIFT+Y
[줄 위로 이동](../../cmd/edit/move_line_up) | ⌥⌘[ | ⇧⌘↑ | CTRL + SHIFT + UP
[줄 아래로 이동](../../cmd/edit/move_line_down) | ⌥⌘] | ⇧⌘↓ | CTRL + SHIFT + DOWN
[위에 빈 줄 삽입](../../cmd/insert/line_open_above) | ⇧↩ | ⇧↩ | SHIFT+ENTER
[아래에 빈 줄 삽입](../../cmd/insert/line_open_below) | ⇧⌘↩ | ⇧⌘↩ | CTRL+SHIFT+ENTER
[모두 선택](../../cmd/edit/edit_select_all) | ⌘A | ⌘A | CTRL+A
[모든 항목 선택](../../cmd/search/select_all_occurrences) | ⇧⌘A | ⇧⌘A | CTRL+Shift+A
[다음 항목 추가](../../cmd/search/add_next_occurrence) | ⌘R | ⌘R | CTRL+R
[점프](../../cmd/edit/jump) | ⌘L | ⌘G | CTRL+G
[뒤로](../../cmd/edit/caret_back) | ⌃- | ⌥← | ALT + LEFT
[앞으로](../../cmd/edit/caret_forward) | ⌃⇧- | ⌥→ | ALT + RIGHT
[마지막 편집된 위치로 커서 이동](../../cmd/edit/move_last_edit) | ⌥⌘Z | ⇧⌘Z | CTRL + SHIFT + Z
[창 위치 복원](../../cmd/window/restore_pos) | ⌘9 | ⌘9 | CTRL + 9
[일치 괄호/대괄호 찾기](../../cmd/edit/next_paren) | ⌃] | ⌘] | CTRL+\]
[일치 괄호/대괄호 선택](../../cmd/edit/shift_next_paren) | ⌃⇧] | ⇧⌘] | CTRL+SHIFT+\]
[일치 태그 찾기](../../cmd/edit/next_tag) | ⌃. | ⌘. | CTRL+.
[일치 태그 선택](../../cmd/edit/shift_next_tag) | ⌃⇧. | ⇧⌘. | CTRL+SHIFT+.
[마지막 명령 반복](../../cmd/edit/repeat_last_command) | ⇧⌘R | ⇧⌘G | CTRL+Shift+G
[삽입/덮어쓰기](../../cmd/insert/insert) | Insert | Insert | Insert
[현재 구성 속성](../../cmd/tools/customize) | ⌥⌘, | ⌥↩, ⌥⌘, | ALT+ENTER

### 삽입

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[날짜 및 시간](../../cmd/insert/insert_date_time) | ⇧F5 | ⇧F5 | SHIFT+F5
[특수 문자 삽입](../../cmd/insert/insert_control) | ⇧⌘I | ⇧⌘I | CTRL + SHIFT + I
[이모지 삽입](../../cmd/insert/insert_emoji) | ⌃⌘Space | ⌃⌘Space | 없음
[번호 매기기](../../cmd/insert/numbering) | ⌥⌘N | ⌥⌘N | ALT+N
[양음 부호 삽입](../../cmd/insert/insert_acute) | 없음 | ⌘' | CTRL+'
[억음 부호 삽입](../../cmd/insert/insert_grave) | 없음 | 없음 | CTRL+\`
[곡절 부호 삽입](../../cmd/insert/insert_circumflex) | 없음 | ⇧⌘6 | CTRL+SHIFT+6
[물결표 삽입](../../cmd/insert/insert_tilde) | 없음 | 없음 | CTRL+SHIFT+\`
[분음 부호 삽입](../../cmd/insert/insert_diaeresis) | 없음 | ⇧⌘; | CTRL + SHIFT + ;
[갈고리형 부호 삽입](../../cmd/insert/insert_cedilla) | 없음 | 없음 | CTRL + ,
[링 삽입](../../cmd/insert/insert_ring_above) | 없음 | ⇧⌘2 | CTRL+SHIFT+2
[합자 삽입](../../cmd/insert/insert_ligature) | 없음 | ⇧⌘7 | CTRL+SHIFT+7
[획 삽입](../../cmd/insert/insert_stroke) | 없음 | ⌘/ | CTRL+/
[캐론 삽입](../../cmd/insert/insert_caron) | 없음 | ⌥⇧⌘6 | ALT+SHIFT+6
[장음 삽입](../../cmd/insert/insert_macron) | 없음 | 없음 | ALT + -
[저작권 삽입](../../cmd/insert/insert_copyright) | 없음 | 없음 | ALT+CTRL+C
[등록 상표 삽입](../../cmd/insert/insert_registered) | 없음 | ⌥⌘R | ALT+CTRL+R
[상표 삽입](../../cmd/insert/insert_trademark) | 없음 | ⌥⌘T | ALT+CTRL+T
[유로 삽입](../../cmd/insert/insert_euro) | 없음 | ⌥⌘E | ALT+CTRL+E
[반전된 느낌표 삽입](../../cmd/insert/insert_inverted_exclamation) | 없음 | ⌥⇧⌘1 | ALT+CTRL+SHIFT+1
[반전된 물음표 삽입](../../cmd/insert/insert_inverted_question) | 없음 | ⌥⇧⌘/ | ALT+CTRL+SHIFT+/

### 변환

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[소문자로](../../cmd/convert/make_lower) | ⌘U | ⌘U | CTRL+U
[대문자로](../../cmd/convert/make_upper) | ⇧⌘U | ⇧⌘U | CTRL+SHIFT+U
[반각/전각 변환](../../cmd/edit/convert) | ⌘T | ⌘T | CTRL+T
[굵게](../../cmd/edit/markdown_bold) | ⌘B | ⌘B | CTRL+B
[문자 코드 값](../../cmd/view/watch_char_code) | ⌘I | ⌘I | CTRL+I
[줄 들여쓰기](../../cmd/convert/indent) | ⌘] | 없음 | 없음
[줄 내어쓰기](../../cmd/convert/unindent) | ⌘[ | ⇧⇥ | SHIFT + TAB

### 책갈피

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[책갈피 설정/해제](../../cmd/bookmarks/bookmark_toggle) | ⌘F2 | ⌘F2 | CTRL+F2 또는 Ctrl+K, K
[이 그룹 내 다음 책갈피](../../cmd/bookmarks/bookmark_next) | F2 | F2 | F2
[이 그룹 내 이전 책갈피](../../cmd/bookmarks/bookmark_prev) | ⇧F2 | ⇧F2 | SHIFT+F2
[이 문서 내 모든 책갈피 지우기](../../cmd/bookmarks/bookmark_clear) | ⇧⌘F2 | ⇧⌘F2 | CTRL+SHIFT+F2 또는 Ctrl+K, L

### 검색

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[찾기](../../cmd/search/edit_find) | ⌘F | ⌘F | CTRL+F
[다음 찾기](../../cmd/search/edit_repeat) | ⌘G, F3 | F3 | F3
[이전 찾기](../../cmd/search/edit_repeat_back) | ⇧⌘G, ⇧F3 | ⇧F3 | SHIFT+F3
[다음 단어 찾기](../../cmd/search/find_next_word) | ⌥⌘G, ⌘F3 | ⌘F3 | Ctrl+F3
[이전 단어 찾기](../../cmd/search/find_prev_word) | ⌥⇧⌘G, ⇧⌘F3 | ⇧⌘F3 | CTRL+SHIFT+F3
[찾기 강조 표시 지우기](../../cmd/search/erase_find_hilite) | ⌥F3 | ⌥F3 | ALT+F3
[바꾸기](../../cmd/search/edit_replace) | ⌥⌘F | ⌘H | CTRL+H
[파일 내 찾기](../../cmd/search/grep) | ⇧⌘F | ⇧⌘F | CTRL+SHIFT+F
[파일 내 바꾸기](../../cmd/search/replace_in_files) | ⌥⇧⌘F | ⇧⌘H | CTRL+SHIFT+H
[찾기 도구 모음으로 포커스](../../cmd/search/focus_find_bar) | ⌘D | ⌘D | CTRL+D
[필터 도구 모음에 포커스 설정](../../cmd/search/focus_filter_bar) | ⇧⌘D | ⇧⌘D | Ctrl+Shift+D
[다음 경고 문자/유니코드 찾기](../../cmd/search/find_next_unicode) | F9 | F9 | F9
[이전 경고 문자/유니코드 찾기](../../cmd/search/find_prev_unicode) | ⇧F9 | ⇧F9 | SHIFT+F9
[유니코드 강조 표시 지우기](../../cmd/search/erase_unicode_hilite) | ⌥F9 | ⌥F9 | ALT+F9
[다음 맞춤법 오류](../../cmd/edit/spell_next) | ⌘; | ⌘M | CTRL+M
[이전 맞춤법 오류](../../cmd/edit/spell_prev) | ⌥⌘; | ⇧⌘M | CTRL+SHIFT+M
[다음으로 점프](../../cmd/edit/jump_next) | ⌘', F4 | F4 | F4
[이전으로 점프](../../cmd/edit/jump_prev) | ⇧⌘', ⇧F4 | ⇧F4 | SHIFT+F4
[태그 점프](../../cmd/edit/tag_jump) | ⌃⌘J, F10 | F10 | F10
[빠른 실행](../../cmd/tools/search_all_commands) | ⌘K | ⌘K | CTRL+Q
[명령어 검색](../../cmd/tools/ql_commands) | ⇧⌘C | ⇧⌘C | CTRL+SHIFT+C
[옵션 검색](../../cmd/tools/ql_options) | ⇧⌘O | ⇧⌘O | CTRL+SHIFT+O
[기호 검색](../../cmd/search/ql_symbols) | 없음 | 없음 | CTRL+SHIFT+S

### 보기 및 창

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[줄 바꿈 없음](../../cmd/view/wrap_none) | ⌘1 | ⌘1 | CTRL+1
[문자에 맞춰 줄 바꿈](../../cmd/view/wrap_by_char) | ⌘2 | ⌘2 | CTRL+2
[창에 맞춰 줄 바꿈](../../cmd/view/wrap_by_window) | ⌘3 | ⌘3 | CTRL+3
[페이지에 맞춰 줄 바꿈](../../cmd/view/wrap_by_paper) | ⌘4 | ⌘4 | CTRL+4
[글꼴 크기 재설정](../../cmd/view/reset_font_size) | ⌘0 | ⌘0 | CTRL+0
[출력](../../cmd/view/view_output) | ⌥⌘2 | ⌥⌘2 | ALT+2
[레이아웃](../../cmd/view/layout1) | ⌃⌘L, F11 | F11 | F11
[구성 선택 (팝업 메뉴)](../../cmd/tools/config_popup) | ⇧F11 | ⇧F11 | SHIFT + F11
[사용자 지정 모음 옵션](../../cmd/window/pane_menu) | ⌥⌘. | ⌥⌘. | ALT+.
[분할](../../cmd/window/window_split) | ⌘F12 | ⌘F12 | CTRL+F12
[분할 제거](../../cmd/window/window_delete_panes) | ⇧F12 | ⇧F12 | SHIFT+F12
[가로 분할 설정/해제](../../cmd/window/window_split_horz_toggle) | ⌥⌘- | ⌘- | CTRL + -
[다음 창](../../cmd/window/next_pane) | F6 | F6 | F6
[이전 창](../../cmd/window/prev_pane) | ⇧F6 | ⇧F6 | SHIFT+F6
[다음](../../cmd/window/next_window) | ⌃⇥ | ⌃⇥ | CTRL+TAB
[이전](../../cmd/window/prev_window) | ⌃⇧⇥ | ⌃⇧⇥ | CTRL+SHIFT+TAB
[오른쪽 문서](../../cmd/window/right_doc) | ⇧⌘], ⌘F6 | ⌘F6 | CTRL + F6
[왼쪽 문서](../../cmd/window/left_doc) | ⇧⌘[, ⇧⌘F6 | ⇧⌘F6 | CTRL + SHIFT + F6
[도움말 항목 검색](../../cmd/help/help_finder) | ⌘?, ⌘F1 | ⌘?, ⌘F1 | CTRL+F1
[매크로 키워드 찾기](../../cmd/macros/macro_help_word) | F1 | F1 | F1

### 비교

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[다음 변경 내용](../../cmd/diff/compare_next) | ⌃⌘↓, F7 | F7 | F7
[이전 변경 내용](../../cmd/diff/compare_prev) | ⌃⌘↑, ⇧F7 | ⇧F7 | SHIFT+F7
[다음 변경된 문자](../../cmd/diff/compare_next_char) | ⌘F7 | ⌘F7 | CTRL+F7
[이전 변경된 문자](../../cmd/diff/compare_prev_char) | ⇧⌘F7 | ⇧⌘F7 | CTRL+SHIFT+F7
[다시 검사](../../cmd/diff/compare_rescan) | F5 | F5 | **F5**

### 선택

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[문자 선택](../../cmd/edit/select_char) | F8 | F8 | F8
[줄 선택](../../cmd/edit/select_line) | ⌘F8 | ⌘F8 | CTRL+F8
[세로 선택](../../cmd/edit/select_box) | ⇧⌘F8 | ⇧⌘F8 | CTRL+Shift+F8
[단어 선택](../../cmd/edit/select_word) | ⌥F8 | ⌥F8 | ALT+F8
[시작점과 끝점을 전환](../../cmd/edit/switch_start_end_select) | ⇧F8 | ⇧F8 | Shift + F8
[한 줄 위까지 선택 (세로 모드)](../../cmd/edit/box_extend_up) | ⌃⇧↑ | ⌥⌘↑ | ALT+CTRL+UP ARROW
[한 줄 아래까지 선택 (세로 모드)](../../cmd/edit/box_extend_down) | ⌃⇧↓ | ⌥⌘↓ | ALT+CTRL+DOWN ARROW
[왼쪽 문자까지 선택 (세로 모드)](../../cmd/edit/box_extend_left) | ⌃⇧← | ⌥⌘← | ALT+CTRL+LEFT ARROW
[오른쪽 문자까지 선택 (세로 모드)](../../cmd/edit/box_extend_right) | ⌃⇧→ | ⌥⌘→ | ALT+CTRL+RIGHT ARROW
[다중 선택에서 상단 선택 취소](../../cmd/edit/cancel_top_sel) | ⌃⌥⌘↓ | ⌥⇧⌘↓ | ALT+CTRL+SHIFT+DOWN
[다중 선택에서 하단 선택 취소](../../cmd/edit/cancel_bottom_sel) | ⌃⌥⌘↑ | ⌥⇧⌘↑ | ALT+CTRL+SHIFT+UP
[취소](../../cmd/edit/escape) | Esc | Esc | ESC

### 커서 이동 및 삭제

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[왼쪽 문자로](../../cmd/edit/left) | ←, ⌃B | ←, ⌃B | LEFT ARROW
[오른쪽 문자로](../../cmd/edit/right) | →, ⌃F | →, ⌃F | RIGHT ARROW
[줄 위로](../../cmd/edit/up) | ↑, ⌃P | ↑, ⌃P | UP ARROW
[줄 아래로](../../cmd/edit/down) | ↓, ⌃N | ↓, ⌃N | DOWN ARROW
[왼쪽 문자까지 선택](../../cmd/edit/shift_left) | ⇧← | ⇧← | SHIFT+LEFT ARROW
[오른쪽 문자까지 선택](../../cmd/edit/shift_right) | ⇧→ | ⇧→ | SHIFT+RIGHT ARROW
[한 줄 위까지 선택](../../cmd/edit/shift_up) | ⇧↑ | ⇧↑ | Shift+UP ARROW
[한 줄 아래까지 선택](../../cmd/edit/shift_down) | ⇧↓ | ⇧↓ | SHIFT+DOWN ARROW
[왼쪽 단어](../../cmd/edit/left_word) | ⌥← | ⌘← | CTRL+LEFT ARROW
[오른쪽 단어](../../cmd/edit/right_word) | ⌥→ | ⌘→ | CTRL+RIGHT ARROW
[왼쪽 단어까지 선택](../../cmd/edit/shift_left_word) | ⌥⇧← | ⇧⌘← | CTRL+SHIFT+LEFT ARROW
[오른쪽 단어까지 선택](../../cmd/edit/shift_right_word) | ⌥⇧→ | ⇧⌘→ | CTRL+SHIFT+RIGHT ARROW
[홈 또는 텍스트 시작점](../../cmd/edit/home_text) | Home | Home | HOME
[홈 또는 텍스트 시작점까지 선택](../../cmd/edit/shift_home_text) | ⇧Home | ⇧Home | SHIFT+HOME
[줄의 끝](../../cmd/edit/end) | ⌘→, End | End | END
[끝까지 선택](../../cmd/edit/shift_end) | ⇧⌘→, ⇧End | ⇧End | SHIFT+END
[홈](../../cmd/edit/home) | ⌘← | ⌥⌘Home | CTRL + ALT + HOME
[논리 홈](../../cmd/edit/logical_home) | ⌥↑, ⌃A | ⌥Home | ALT+HOME
[논리 줄의 끝](../../cmd/edit/logical_end) | ⌥↓, ⌃E | ⌥End | ALT+END
[논리 홈까지 선택](../../cmd/edit/shift_logical_home) | ⌥⇧↑ | ⌥⇧Home | ALT+SHIFT+HOME
[논리 줄의 끝까지 선택](../../cmd/edit/shift_logical_end) | ⌥⇧↓ | ⌥⇧End | ALT+SHIFT+END
[이전 논리 줄](../../cmd/edit/prev_logical_line) | ⌘Page Up | ⌘Page Up | CTRL+PAGE UP
[다음 논리 줄](../../cmd/edit/next_logical_line) | ⌘Page Down | ⌘Page Down | CTRL+PAGE DOWN
[위쪽](../../cmd/edit/top) | ⌘↑, ⌘Home | ⌘Home | CTRL+HOME
[아래쪽](../../cmd/edit/bottom) | ⌘↓, ⌘End | ⌘End | CTRL+END
[맨 위까지 선택](../../cmd/edit/shift_top) | ⇧⌘↑, ⇧⌘Home | ⇧⌘Home | CTRL+SHIFT+HOME
[맨 아래까지 선택](../../cmd/edit/shift_bottom) | ⇧⌘↓, ⇧⌘End | ⇧⌘End | CTRL+SHIFT+END
[페이지 위로](../../cmd/edit/pageup) | ⌥Page Up | Page Up | PAGE UP
[페이지 아래로](../../cmd/edit/pagedown) | ⌥Page Down | Page Down | PAGE DOWN
[한 페이지 위까지 선택](../../cmd/edit/shift_pageup) | ⇧Page Up | ⇧Page Up | SHIFT+PAGE UP
[한 페이지 아래까지 선택](../../cmd/edit/shift_pagedown) | ⇧Page Down | ⇧Page Down | SHIFT+PAGE DOWN
[창 위쪽](../../cmd/edit/window_top) | ⌃⌥Page Up | ⌥Page Up | ALT+PAGE UP
[창 아래쪽](../../cmd/edit/window_bottom) | ⌃⌥Page Down | ⌥Page Down | ALT+PAGE DOWN
[줄 스크롤 위](../../cmd/window/scroll_up) | ⌥⌘↑ | ⌘↑ | CTRL+UP ARROW
[줄 스크롤 아래](../../cmd/window/scroll_down) | ⌥⌘↓ | ⌘↓ | CTRL+DOWN ARROW
[상단 가장자리 (셀 선택 모드에서만)](../../cmd/csv/top_edge) | 없음 | 없음 | CTRL+UP ARROW (Cell Selection Mode Only)
[하단 가장자리 (셀 선택 모드에서만)](../../cmd/csv/bottom_edge) | 없음 | 없음 | CTRL+DOWN ARROW (Cell Selection Mode Only)
[좌측 가장자리 (셀 선택 모드에서만)](../../cmd/csv/left_edge) | 없음 | 없음 | CTRL+LEFT ARROW (Cell Selection Mode Only)
[우측 가장자리 (셀 선택 모드에서만)](../../cmd/csv/right_edge) | 없음 | 없음 | CTRL+RIGHT ARROW (Cell Selection Mode Only)
[상단 가장자리 확장 (셀 선택 모드에서만)](../../cmd/csv/shift_top_edge) | 없음 | 없음 | CTRL+SHIFT+UP ARROW (Cell Selection Mode Only)
[하단 가장자리 확장 (셀 선택 모드에서만)](../../cmd/csv/shift_bottom_edge) | 없음 | 없음 | CTRL+SHIFT+DOWN ARROW (Cell Selection Mode Only)
[좌측 가장자리 확장 (셀 선택 모드에서만)](../../cmd/csv/shift_left_edge) | 없음 | 없음 | CTRL+SHIFT+LEFT ARROW (Cell Selection Mode Only)
[우측 가장자리 확장 (셀 선택 모드에서만)](../../cmd/csv/shift_right_edge) | 없음 | 없음 | CTRL+SHIFT+RIGHT ARROW (Cell Selection Mode Only)
[셀 편집 (셀 선택 모드에서만)](../../cmd/csv/csv_edit_cell) | 없음 | 없음 | F2 (Cell Selection Mode Only)
[내용 지우기 (셀 선택 모드에서만)](../../cmd/csv/clear_contents) | 없음 | 없음 | **DELETE** (Cell Selection mode only)
[이전 셀](../../cmd/csv/prev_cell) | ⌃⌥← | ⌥⇧← | ALT+SHIFT+LEFT ARROW
[다음 셀](../../cmd/csv/next_cell) | ⌃⌥→ | ⌥⇧→ | ALT+SHIFT+RIGHT ARROW
[이전 노드](../../cmd/edit/outline_prev_node) | ⌃⌥↑ | ⌥↑ | Alt+Up
[다음 노드](../../cmd/edit/outline_next_node) | ⌃⌥↓ | ⌥↓ | Alt+Down
[이전 노드까지 선택](../../cmd/edit/shift_prev_node) | ⌃⌥⇧↑ | ⌥⇧↑ | Alt+Shift+Up
[다음 노드까지 선택](../../cmd/edit/shift_next_node) | ⌃⌥⇧↓ | ⌥⇧↓ | Alt+Shift+Down
[왼쪽 문자 삭제](../../cmd/edit/back) | ⌫, ⌃H | ⌫ | Backspace
[삭제](../../cmd/edit/delete) | ⌦, ⌃D | ⌦, ⇧⌫ | SHIFT+BACKSPACE 또는 DELETE
[왼쪽 단어 삭제](../../cmd/edit/delete_left_word) | ⌥⌫ | ⌘⌫ | CTRL+BACKSPACE
[오른쪽 단어 삭제](../../cmd/edit/delete_right_word) | ⌥⌦ | ⌘⌦ | CTRL+DELETE
[단어 삭제](../../cmd/edit/delete_word) | ⌥⇧⌦ | ⇧⌘⌦ | CTRL+SHIFT+DELETE
[탭 삽입/줄 들여쓰기](../../cmd/edit/tab) | ⇥ | ⇥ | TAB
[반전 탭/줄 내어쓰기](../../cmd/edit/shift_tab) | ⇧⇥ | 없음 | 없음

### 매크로

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[매크로 녹화 시작/중지](../../cmd/macros/quick_macro_record) | ⌃⇧R | ⌃⇧R | CTRL+SHIFT+R
[매크로 실행](../../cmd/macros/quick_macro_run) | ⌃⇧P | ⌃⇧P | CTRL+SHIFT+P

### 도구

명령 | Mac 기본값 | Windows 스타일 | EmEditor for Windows
--|--|--|--
[도구 작업 종료](../../cmd/tools/terminate_tool) | 없음 | 없음 | CTRL+BREAK
[설정/해제 IME](../../cmd/edit/toggle_ime) | 없음 | 없음 | CTRL+F11
[사용자 메뉴 (1)](../../cmd/tools/user_menu1) | 없음 | 없음 | CTRL + K
