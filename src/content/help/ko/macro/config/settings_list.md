# 구성의 모든 설정

이 페이지에서는 [구성 속성](../../dlg/properties/index)의 설정과 매크로에서 각 설정에 사용하는 속성을 보여 줍니다. `cfg`는 [`Config` 개체](index)이며, 예를 들어 `cfg = document.Config;`로 가져옵니다. 설정을 변경한 다음에는 `cfg.Save();`로 구성을 저장하십시오.

이 페이지에 없는 설정에는 해당하는 속성이 없습니다.

## 자동 저장 페이지

| 설정 | 속성 |
| --- | --- |
| **자동 저장** | [`cfg.AutoSave.Enabled`](../auto_save_prop/enabled) |
| **자동 저장 폴더** | [`cfg.AutoSave.Folder`](../auto_save_prop/folder) |
| **분** | [`cfg.AutoSave.Interval`](../auto_save_prop/interval) |
| **같은 파일 이름이 존재할 경우 이름 변경** | [`cfg.AutoSave.RenameIfSameNameExists`](../auto_save_prop/rename_if_same_name_exists) |
| **자동 저장 폴더에 저장** | [`cfg.AutoSave.SaveToFolder`](../auto_save_prop/save_to_folder) |

## 백업 페이지

| 설정 | 속성 |
| --- | --- |
| **백업 폴더** | [`cfg.Backup.Folder`](../backup_prop/folder) |
| **같은 파일 이름이 존재할 경우 이름 변경** | [`cfg.Backup.RenameIfSameNameExists`](../backup_prop/rename_if_same_name_exists) |
| **백업 폴더에 백업 저장** | [`cfg.Backup.SaveToFolder`](../backup_prop/save_to_folder) |
| **휴지통 이용이 불가능할 경우 백업 폴더에 저장** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../backup_prop/save_to_folder_if_recycle_failed) |
| **같은 폴더에 백업 저장** | [`cfg.Backup.SaveToSameFolder`](../backup_prop/save_to_same_folder) |
| **백업을 위하여 휴지통 사용** | [`cfg.Backup.UseRecycleBin`](../backup_prop/use_recycle_bin) |

## 디스플레이 페이지

| 설정 | 속성 |
| --- | --- |
| **문자 간격** | [`cfg.Display.CharacterSpace`](../display_prop/character_space) |
| **줄 간격** | [`cfg.Display.LineSpace`](../display_prop/line_space) |
| **따옴표** | [`cfg.Display.QuoteMarks`](../display_prop/quote_marks) |
| **검색 색상** | [`cfg.Display.SearchColors`](../display_prop/search_colors) |

## 새 파일 상세 정보 대화 상자

| 설정 | 속성 |
| --- | --- |
| **인코딩** | [`cfg.FileNew.Encoding`](../file_new_prop/encoding) |
| **초기 폴더** | [`cfg.FileNew.InitialFolder`](../file_new_prop/initial_folder) |
| **개행 문자** | [`cfg.FileNew.ReturnMethod`](../file_new_prop/return_method) |
| **초기 폴더 설정** | [`cfg.FileNew.SetInitialFolder`](../file_new_prop/set_initial_folder) |
| **서식 파일** | [`cfg.FileNew.TemplateFile`](../file_new_prop/template_file) |
| **유니코드 서명(BOM) 추가** | [`cfg.FileNew.UnicodeSignature`](../file_new_prop/unicode_signature) |
| **서식 파일 사용** | [`cfg.FileNew.UseTemplate`](../file_new_prop/use_template) |

## 파일 페이지

| 설정 | 속성 |
| --- | --- |
| **다른 프로그램에 의해 변경됨** | [`cfg.File.CheckFileChanged`](../file_prop/check_file_changed) |
| **모두 감지** | [`cfg.File.DetectAll`](../file_prop/detect_all) |
| **HTML/XML 문자 집합 감지** | [`cfg.File.DetectCharset`](../file_prop/detect_charset) |
| **감지할 CSV 파일** (1) | [`cfg.File.DetectCSV`](../file_prop/detect_csv) |
| **감지할 CSV 파일** (2) | [`cfg.File.DetectTSV`](../file_prop/detect_tsv) |
| **감지할 CSV 파일** (3) | [`cfg.File.DetectDSV`](../file_prop/detect_dsv) |
| **유니코드 서명 감지 (BOM)** | [`cfg.File.DetectUnicodeSignature`](../file_prop/detect_unicode_signature) |
| **UTF-8 감지** | [`cfg.File.DetectUTF8`](../file_prop/detect_utf8) |
| **여는 인코딩** | [`cfg.File.Encoding`](../file_prop/encoding) |
| **활성화 중이 아닐 경우 전체 경로 제외** | [`cfg.File.NoFullPathIfNotActive`](../file_prop/no_full_path_if_not_active) |
| **메모장 호환 가능 다이어리** | [`cfg.File.NotepadDiary`](../file_prop/notepad_diary) |
| **일관되지 않은 개행 문자 확인** | [`cfg.File.PromptInconsistentReturns`](../file_prop/prompt_inconsistent_returns) |
| **잘못된 문자가 있으면 확인** | [`cfg.File.PromptInvalid`](../file_prop/prompt_invalid) |
| **Null 문자가 있으면 확인** | [`cfg.File.PromptNull`](../file_prop/prompt_null) |
| **전체 경로와 함께 파일 이름 보이기** | [`cfg.File.ShowFullPath`](../file_prop/show_full_path) |
| **기본 확장자** | [`cfg.FileSave.DefaultExtension`](../file_save_prop/default_extension) |

## 저장 세부 정보 대화 상자

| 설정 | 속성 |
| --- | --- |
| **항상 저장 활성화** | [`cfg.FileSave.AlwaysEnabled`](../file_save_prop/always_enabled) |
| **저장 시 비어 있는 파일 삭제** | [`cfg.FileSave.DeleteEmpty`](../file_save_prop/delete_empty) |
| **줄의 마지막에서 공백 삭제** | [`cfg.FileSave.DeleteSpacesAtEnd`](../file_save_prop/delete_spaces_at_end) |
| **인코딩** | [`cfg.FileSave.Encoding`](../file_save_prop/encoding) |
| **저장 시 개행 문자 삽입** | [`cfg.FileSave.InsertReturns`](../file_save_prop/insert_returns) |
| **제목 없음 문서 자동 이름 지정** | [`cfg.FileSave.NameUntitled`](../file_save_prop/name_untitled) |
| **명명된 엔터티 참조 사용** | [`cfg.FileSave.NamedEntity`](../file_save_prop/named_entity) |
| **유니코드를 HTML/XML 문자 참조로 저장** | [`cfg.FileSave.NumericEntity`](../file_save_prop/numeric_entity) |
| **이름을 바꿀 때 이전 파일을 삭제하기 전에 확인** | [`cfg.FileSave.PromptRename`](../file_save_prop/prompt_rename) |
| **유니코드를 ANSI로 저장할 때 확인** | [`cfg.FileSave.PromptUnicode`](../file_save_prop/prompt_unicode) |
| **개행 문자** | [`cfg.FileSave.ReturnMethod`](../file_save_prop/return_method) |
| **탭을 공백으로 저장** | [`cfg.FileSave.TabsAsSpaces`](../file_save_prop/tabs_as_spaces) |
| **유니코드 서명(BOM) 추가** | [`cfg.FileSave.UnicodeSignature`](../file_save_prop/unicode_signature) |

## 글꼴 사용자 지정 대화 상자

| 설정 | 속성 |
| --- | --- |
| **화면 글꼴을 프린터 글꼴로 사용** | [`cfg.Font.SameFontPrint`](../font_prop/same_font_print) |
| **아래 목록에 기본 프린터 글꼴 포함** | [`cfg.Font.UsePrinterFont`](../font_prop/use_printer_font) |

## 일반 페이지

| 설정 | 속성 |
| --- | --- |
| **컨트롤 문자 삽입 허용** | [`cfg.General.AllowControlCharacter`](../general_prop/allow_control_character) |
| **줄/열 번호 표시 방식** | [`cfg.General.LineColumnMode`](../general_prop/line_column_mode) |
| **0부터 시작하는 줄/열 번호 표시** | [`cfg.General.LineNumbersZeroBase`](../general_prop/line_numbers_zero_base) |
| **일반 줄 여백** | [`cfg.General.MarginNormal`](../general_prop/margin_normal) |
| **따옴표 붙은 줄 여백** | [`cfg.General.MarginQuote`](../general_prop/margin_quote) |
| **창 왼쪽 가장자리에 공백 없음** | [`cfg.General.NoSpaceEdge`](../general_prop/no_space_edge) |
| **입력 방법 편집기 실행** | [`cfg.General.OpenIME`](../general_prop/open_ime) |
| **항상 시스템 기본 인코딩으로 붙여넣기** | [`cfg.General.PasteAnsi`](../general_prop/paste_ansi) |
| **클립보드의 개행 문자 유지** | [`cfg.General.PreserveReturnsClipboard`](../general_prop/preserve_returns_clipboard) |
| **따옴표 문자** | [`cfg.General.QuoteCharacter`](../general_prop/quote_character) |
| **줄 번호 보이기** | [`cfg.General.ShowLineNumbers`](../general_prop/show_line_numbers) |
| **페이지 번호 보이기** | [`cfg.General.ShowPage`](../general_prop/show_page) |
| **눈금자 보이기** | [`cfg.General.ShowRuler`](../general_prop/show_ruler) |
| **가상 공간 활성화** | [`cfg.General.VirtualSpace`](../general_prop/virtual_space) |
| **줄 바꿈** | [`cfg.General.WrapMode`](../general_prop/wrap_mode) |

## 강조 표시 (1) 페이지

| 설정 | 속성 |
| --- | --- |
| **키워드 강조 사용** | [`cfg.Highlight.Enabled`](../highlight_prop/enabled) |
| **태그 시작** | [`cfg.Highlight.TagBegin`](../highlight_prop/tag_begin) |
| **태그 종료** | [`cfg.Highlight.TagEnd`](../highlight_prop/tag_end) |

## 강조 표시 (2) 페이지

| 설정 | 속성 |
| --- | --- |
| **괄호/따옴표 자동 완성** | [`cfg.Highlight.AutoCompleteBrackets`](../highlight_prop/auto_complete_brackets) |
| **주석** - **시작** | [`cfg.Highlight.CommentBegin`](../highlight_prop/comment_begin) |
| **주석** - **종료** | [`cfg.Highlight.CommentEnd`](../highlight_prop/comment_end) |
| **따옴표로 묶인 문자열** - **이스케이프 문자** | [`cfg.Highlight.EscapeCharacter`](../highlight_prop/escape_character) |
| **일치하는 괄호 강조** | [`cfg.Highlight.HighlightMatchingBrackets`](../highlight_prop/highlight_matching_brackets) |
| **일치하는 태그 강조** | [`cfg.Highlight.HighlightMatchingTag`](../highlight_prop/highlight_matching_tag) |
| **주석** - **줄 주석** (1) | [`cfg.Highlight.LineComment1`](../highlight_prop/line_comment1) |
| **주석** - **줄 주석** (2) | [`cfg.Highlight.LineComment2`](../highlight_prop/line_comment2) |
| **따옴표로 묶인 문자열** - **다음 줄로 계속** | [`cfg.Highlight.QuoteContinue`](../highlight_prop/quote_continue) |
| **따옴표로 묶인 문자열** - **큰따옴표** | [`cfg.Highlight.QuoteDouble`](../highlight_prop/quote_double) |
| **따옴표로 묶인 문자열** - **작은따옴표** | [`cfg.Highlight.QuoteSingle`](../highlight_prop/quote_single) |
| **스크립트** - **시작** | [`cfg.Highlight.ScriptBegin`](../highlight_prop/script_begin) |
| **스크립트** - **종료** | [`cfg.Highlight.ScriptEnd`](../highlight_prop/script_end) |
| **특수 구문** | [`cfg.Highlight.SpecialSyntax`](../highlight_prop/special_syntax) |

## 링크 페이지

| 설정 | 속성 |
| --- | --- |
| **활성 문자열** - **HTML 문자 참조** | [`cfg.Highlight.HighlightCharRef`](../highlight_prop/highlight_char_ref) |
| **URI와 이메일 주소에 전각 유니코드 문자 포함 가능** | [`cfg.Link.DBCharURL`](../link_prop/dbc_har_url) |
| **더블 클릭만 사용** | [`cfg.Link.DoubleClickOnly`](../link_prop/double_click_only) |
| **URI와 이메일 주소에 반각 유니코드 문자 포함 가능** | [`cfg.Link.KanaURL`](../link_prop/kana_url) |
| **이 문자들을 인식** | [`cfg.Link.URLCharacters`](../link_prop/url_characters) |
| **끝에 허용되지 않는 문자** | [`cfg.Link.URLCharactersNotEnd`](../link_prop/url_characters_not_end) |

## 탭/들여쓰기 대화 상자

| 설정 | 속성 |
| --- | --- |
| **자동 들여쓰기 활성화** | [`cfg.Indent.AutoIndent`](../indent_prop/auto_indent) |
| **들여쓰기 시작** | [`cfg.Indent.Begin`](../indent_prop/begin) |
| **들여쓰기 끝** | [`cfg.Indent.End`](../indent_prop/end) |
| **구문의 끝** | [`cfg.Indent.EndOfStatement`](../indent_prop/end_of_statement) |
| **(정규식) 다음 무시** | [`cfg.Indent.IgnoreAfter`](../indent_prop/ignore_after) |
| **들여쓰기 열** | [`cfg.Indent.IndentColumns`](../indent_prop/indent_columns) |
| **탭 대신 공백 삽입** | [`cfg.Indent.InsertSpaces`](../indent_prop/insert_spaces) |
| **정규식 사용** | [`cfg.Indent.RegExp`](../indent_prop/reg_exp) |
| **탭 열** | [`cfg.Indent.TabColumns`](../indent_prop/tab_columns) |
| **줄 바꿈 들여쓰기** | [`cfg.Indent.WrapIndent`](../indent_prop/wrap_indent) |

## 언어 서버 페이지

| 설정 | 속성 |
| --- | --- |
| **언어 서버 프로토콜 활성** | [`cfg.LanguageServer.Enabled`](../language_server_prop/enabled) |
| **완성 목록 표시** | [`cfg.LanguageServer.ShowCompletionList`](../language_server_prop/show_completion_list) |
| **호버 도구 설명 표시** | [`cfg.LanguageServer.ShowTooltip`](../language_server_prop/show_tooltip) |
| **문서 유형** | [`cfg.LanguageServer.Type`](../language_server_prop/type) |

## 편집 기호 페이지

| 설정 | 속성 |
| --- | --- |
| **CR과 LF를 다른 편집 기호로 보이기** | [`cfg.Mark.CrLfDifferent`](../mark_prop/cr_lf_different) |
| **컨트롤 문자 보이기** | [`cfg.Mark.ShowControlCharacters`](../mark_prop/show_control_characters) |
| **넓은 공백 보이기** | [`cfg.Mark.ShowDBSpaces`](../mark_prop/show_db_spaces) |
| **파일의 끝 보이기** | [`cfg.Mark.ShowEOF`](../mark_prop/show_eof) |
| **들여쓰기 가이드 보이기** | [`cfg.Mark.ShowIndentGuides`](../mark_prop/show_indent_guides) |
| **개행 문자 표시** | [`cfg.Mark.ShowReturns`](../mark_prop/show_returns) |
| **공백 보이기** | [`cfg.Mark.ShowSpaces`](../mark_prop/show_spaces) |
| **탭 보이기** | [`cfg.Mark.ShowTabs`](../mark_prop/show_tabs) |
| **사용자 지정 가이드 보이기** | [`cfg.Mark.ShowUserDefinedGuides`](../mark_prop/show_user_defined_guides) |

## 줄 바꿈 없음 페이지

| 설정 | 속성 |
| --- | --- |
| **줄 바꿈 없는 단어 활성화** | [`cfg.NoWrap.Enabled`](../no_wrap_prop/enabled) |

## 인쇄 페이지

| 설정 | 속성 |
| --- | --- |
| **구분선 그리기** | [`cfg.Print.DrawSeparatingLines`](../print_prop/draw_separating_lines) |
| **바닥글** | [`cfg.Print.Footer`](../print_prop/footer) |
| **머리글** | [`cfg.Print.Header`](../print_prop/header) |
| **색과 밑줄 무시** | [`cfg.Print.IgnoreColor`](../print_prop/ignore_color) |
| **줄 사이 공백** | [`cfg.Print.LineSpace`](../print_prop/line_space) |
| **줄 번호 인쇄** | [`cfg.Print.ShowLineNumbers`](../print_prop/show_line_numbers) |
| **인쇄 시 페이지 기준 줄 바꿈** | [`cfg.Print.WrapPage`](../print_prop/wrap_page) |

## 스크롤 페이지

| 설정 | 속성 |
| --- | --- |
| **2줄 스크롤** | [`cfg.Scroll.DoubleLineScroll`](../scroll_prop/double_line_scroll) |
| **빠른 커서 움직임** | [`cfg.Scroll.FastCursorMove`](../scroll_prop/fast_cursor_move) |
| **1/2 페이지 스크롤** | [`cfg.Scroll.HalfPage`](../scroll_prop/half_page) |
| **가로 스크롤 바** | [`cfg.Scroll.HorizontalBar`](../scroll_prop/horizontal_bar) |
| **가로 눈금** | [`cfg.Scroll.HorizontalGrid`](../scroll_prop/horizontal_grid) |
| **가로 줄** | [`cfg.Scroll.HorizontalLine`](../scroll_prop/horizontal_line) |
| **항상 1 페이지 가로 스크롤 활성화** | [`cfg.Scroll.HorizontalPage`](../scroll_prop/horizontal_page) |
| **스크롤링으로 커서 이동** | [`cfg.Scroll.MoveCursorScroll`](../scroll_prop/move_cursor_scroll) |
| **활성 창에서만 스크롤 바 보이기** | [`cfg.Scroll.ShowOnlyActive`](../scroll_prop/show_only_active) |
| **부드럽게 스크롤** | [`cfg.Scroll.Smooth`](../scroll_prop/smooth) |
| **속도** | [`cfg.Scroll.SmoothSpeed`](../scroll_prop/smooth_speed) |
| **세로 스크롤 바** | [`cfg.Scroll.VerticalBar`](../scroll_prop/vertical_bar) |
| **세로 줄** | [`cfg.Scroll.VerticalLine`](../scroll_prop/vertical_line) |
| **항상 1 페이지 세로 스크롤 활성화** | [`cfg.Scroll.VerticalPage`](../scroll_prop/vertical_page) |

## 맞춤법 페이지

| 설정 | 속성 |
| --- | --- |
| **CamelCase 지원** | [`cfg.Spell.CamelCase`](../spell_prop/camelcase) |
| **주석** | [`cfg.Spell.Comment`](../spell_prop/comment) |
| **큰따옴표로 묶인 문자열** | [`cfg.Spell.DoubleQuotes`](../spell_prop/doublequotes) |
| **맞춤법 확인** | [`cfg.Spell.Enabled`](../spell_prop/enabled) |
| **강조 표시된 텍스트** | [`cfg.Spell.Highlight`](../spell_prop/highlight) |
| **하이퍼링크** | [`cfg.Spell.Hyperlink`](../spell_prop/hyperlink) |
| **태그** | [`cfg.Spell.InTag`](../spell_prop/intag) |
| **인용된 줄** | [`cfg.Spell.Quote`](../spell_prop/quote) |
| **지정되지 않은 텍스트** | [`cfg.Spell.Rest`](../spell_prop/rest) |
| **스크립트** | [`cfg.Spell.Script`](../spell_prop/script) |
| **작은따옴표로 묶인 문자열** | [`cfg.Spell.SingleQuotes`](../spell_prop/singlequotes) |

## 줄 바꿈 페이지

| 설정 | 속성 |
| --- | --- |
| **다음 문자 줄 바꿈 처리** | [`cfg.Wrap.Kinsoku`](../wrap_prop/kinsoku) |
| **줄 시작에 허용 안 함** | [`cfg.Wrap.KinsokuBegin`](../wrap_prop/kinsoku_begin) |
| **줄 끝에 허용 안 함** | [`cfg.Wrap.KinsokuEnd`](../wrap_prop/kinsoku_end) |
| **단어 단위 줄 바꿈** | [`cfg.Wrap.WordWrap`](../wrap_prop/word_wrap) |
| **기호 뒤 단어 단위 줄 바꿈 사용** | [`cfg.Wrap.WordWrapAfterMarks`](../wrap_prop/word_wrap_after_marks) |

## 목록

다음 속성은 컬렉션입니다. 각 컬렉션에는 색, 글꼴, 단어 또는 바로 가기 키마다 항목이 하나씩 있습니다.

| 목록 | 속성 |
| --- | --- |
| 색 | [`cfg.Display.ColorList`](../display_prop/color_list) |
| 검색한 문자열의 색 | [`cfg.Display.SearchList`](../display_prop/search_list) |
| 화면의 글꼴 | [`cfg.Font.DisplayList`](../font_prop/display_list) |
| 인쇄용 글꼴 | [`cfg.Font.PrintList`](../font_prop/print_list) |
| 강조 표시할 단어 | [`cfg.Highlight.List`](../highlight_prop/list) |
| 바로 가기 키 | [`cfg.Keyboard.List`](../keyboard_prop/list) |
| 줄 끝에서 나누지 않을 단어 | [`cfg.NoWrap.List`](../no_wrap_prop/list) |

## 참조

- [설정 읽기 및 변경 (튜토리얼)](../tutorial/tutorial_settings)
