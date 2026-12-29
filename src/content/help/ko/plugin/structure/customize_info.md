# CCustomizeInfo 클래스

[구성](../../howto/customize/config_select)의 속성을 담고 있습니다. `plugin.h`에 정의되어 있습니다. {{win}}

이 구조체를 직접 사용하는 메시지는 없습니다. 플러그 인은 [프레임워크](../framework/index)의 `GetProfileBinary`로 이 구조체를 읽고, `WriteProfileBinary`로 씁니다. 그런 다음 [`Editor_LoadConfigW`](../macro/editor_loadconfigw)를 호출합니다. 예시는 [EmEditor의 설정 (튜토리얼)](../tutorial/editor_settings)을 참조하십시오.

```cpp
CCustomizeInfo cust;   // 생성자가 모든 멤버를 0으로 설정
GetProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD );
```

두 번째 매개 변수는 구성의 이름입니다. 예를 들면 `L"Text"`입니다.

## 이 방법으로 읽을 수 없는 멤버

`SIZE_OF_CUSTOMIZE_INFO_OLD`에는 `m_szMultiCommentEnd`까지의 모든 멤버가 포함됩니다. EmEditor는 다음 멤버를 다른 곳에 저장하므로 `GetProfileBinary`는 이 멤버들을 반환하지 않으며, 이 멤버들은 비어 있습니다.

- `m_szRegexIgnoreIndent`, `m_szRegexIndentBegin`, `m_szRegexIndentEnd`, `m_szRegexIndentStatement`
- `m_szNewLineComment1`, `m_szNewLineComment2`
- `m_szInitialFolder`, `m_szTemplateFile`

이 값이 필요하면 아래 표에 있는 매크로 속성을 사용하십시오.

## 멤버

각 표의 제목은 [구성 속성](../../dlg/properties/index)에 있는 페이지의 이름입니다. 마지막 열은 매크로의 `Config` 개체에 있는 속성이며, 그 속성의 페이지에서 설정을 설명합니다. 표에 없는 멤버는 이전 버전용이거나 예약되어 있으므로 변경하지 마십시오.

### 일반 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nWrapMode` | BYTE | **줄 바꿈** | [`cfg.General.WrapMode`](../../macro/general_prop/wrap_mode) |
| `m_nMarginNormal` | int | **일반 줄 여백** | [`cfg.General.MarginNormal`](../../macro/general_prop/margin_normal) |
| `m_nMarginQuote` | int | **따옴표 붙은 줄 여백** | [`cfg.General.MarginQuote`](../../macro/general_prop/margin_quote) |
| `m_bPasteAnsi` | bool | **항상 시스템 기본 인코딩으로 붙여넣기** | [`cfg.General.PasteAnsi`](../../macro/general_prop/paste_ansi) |
| `m_bNoSpaceEdge` | bool | **창 왼쪽 가장자리에 공백 없음** | [`cfg.General.NoSpaceEdge`](../../macro/general_prop/no_space_edge) |
| `m_bVirtualSpace` | bool | **가상 공간 활성화** | [`cfg.General.VirtualSpace`](../../macro/general_prop/virtual_space) |
| `m_byteShowLineNum` | BYTE | **줄 번호 보이기**, **0부터 시작하는 줄/열 번호 표시** | [`cfg.General.ShowLineNumbers`](../../macro/general_prop/show_line_numbers), [`cfg.General.LineNumbersZeroBase`](../../macro/general_prop/line_numbers_zero_base) |
| `m_bShowLogicalLine` | BYTE | **줄/열 번호 표시 방식** | [`cfg.General.LineColumnMode`](../../macro/general_prop/line_column_mode) |
| `m_bShowRuler` | bool | **눈금자 보이기** | [`cfg.General.ShowRuler`](../../macro/general_prop/show_ruler) |
| `m_bControlIME` | bool | **입력 방법 편집기 실행** | [`cfg.General.OpenIME`](../../macro/general_prop/open_ime) |
| `m_bAllowCtrlChars` | bool | **컨트롤 문자 삽입 허용** | [`cfg.General.AllowControlCharacter`](../../macro/general_prop/allow_control_character) |
| `m_bShowPage` | bool | **페이지 번호 보이기** | [`cfg.General.ShowPage`](../../macro/general_prop/show_page) |
| `m_bNoChangeCrLf` | bool | **클립보드의 개행 문자 유지** | [`cfg.General.PreserveReturnsClipboard`](../../macro/general_prop/preserve_returns_clipboard) |
| `m_szPrefix[MAX_PREFIX_LENGTH]` | WCHAR | **따옴표 문자** | [`cfg.General.QuoteCharacter`](../../macro/general_prop/quote_character) |

### 강조 표시 (1) 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_byteDefHighlight` | BYTE | 강조 표시할 키워드의 종류 | - |
| `m_bHilite` | bool | **키워드 강조 사용** | [`cfg.Highlight.Enabled`](../../macro/highlight_prop/enabled) |
| `m_chTagLeft` | WCHAR | **태그 시작** | [`cfg.Highlight.TagBegin`](../../macro/highlight_prop/tag_begin) |
| `m_chTagRight` | WCHAR | **태그 종료** | [`cfg.Highlight.TagEnd`](../../macro/highlight_prop/tag_end) |

### 강조 표시 (2) 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_wParenPairBits` | WORD | **괄호 쌍** | - |
| `m_bAutoCompleteParen` | bool | **괄호/따옴표 자동 완성** | [`cfg.Highlight.AutoCompleteBrackets`](../../macro/highlight_prop/auto_complete_brackets) |
| `m_nSpecialSyntax` | BYTE | **특수 구문** | [`cfg.Highlight.SpecialSyntax`](../../macro/highlight_prop/special_syntax) |
| `m_chEscape` | WCHAR | **따옴표로 묶인 문자열** - **이스케이프 문자** | [`cfg.Highlight.EscapeCharacter`](../../macro/highlight_prop/escape_character) |
| `m_bHighlightMatchingTag` | bool | **일치하는 태그 강조** | [`cfg.Highlight.HighlightMatchingTag`](../../macro/highlight_prop/highlight_matching_tag) |
| `m_bHiliteCorresParen` | bool | **일치하는 괄호 강조** | [`cfg.Highlight.HighlightMatchingBrackets`](../../macro/highlight_prop/highlight_matching_brackets) |
| `m_bQuoteType` | BYTE | **따옴표로 묶인 문자열** - **작은따옴표**, **따옴표로 묶인 문자열** - **큰따옴표**, **따옴표로 묶인 문자열** - **다음 줄로 계속** | [`cfg.Highlight.QuoteSingle`](../../macro/highlight_prop/quote_single), [`cfg.Highlight.QuoteDouble`](../../macro/highlight_prop/quote_double), [`cfg.Highlight.QuoteContinue`](../../macro/highlight_prop/quote_continue) |
| `m_szScriptBegin[MAX_SCRIPT_BEGIN]` | WCHAR | **스크립트** - **시작** | [`cfg.Highlight.ScriptBegin`](../../macro/highlight_prop/script_begin) |
| `m_szScriptEnd[MAX_SCRIPT_END]` | WCHAR | **스크립트** - **종료** | [`cfg.Highlight.ScriptEnd`](../../macro/highlight_prop/script_end) |
| `m_szMultiCommentBegin[MAX_MULTI_COMMENT_BEGIN]` | WCHAR | **주석** - **시작** | [`cfg.Highlight.CommentBegin`](../../macro/highlight_prop/comment_begin) |
| `m_szMultiCommentEnd[MAX_MULTI_COMMENT_END]` | WCHAR | **주석** - **종료** | [`cfg.Highlight.CommentEnd`](../../macro/highlight_prop/comment_end) |
| `m_szNewLineComment1[MAX_NEW_LINE_COMMENT]` | WCHAR | **주석** - **줄 주석** (1) | [`cfg.Highlight.LineComment1`](../../macro/highlight_prop/line_comment1) |
| `m_szNewLineComment2[MAX_NEW_LINE_COMMENT]` | WCHAR | **주석** - **줄 주석** (2) | [`cfg.Highlight.LineComment2`](../../macro/highlight_prop/line_comment2) |

### 디스플레이 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nLineSpace` | char | **줄 간격** | [`cfg.Display.LineSpace`](../../macro/display_prop/line_space) |
| `m_nCharSpace` | char | **문자 간격** | [`cfg.Display.CharacterSpace`](../../macro/display_prop/character_space) |
| `m_nMaxFindHilite` | int | **검색 색상** | [`cfg.Display.SearchColors`](../../macro/display_prop/search_colors) |
| `m_szPrefixList[MAX_PREFIX_LIST]` | WCHAR | **따옴표** | [`cfg.Display.QuoteMarks`](../../macro/display_prop/quote_marks) |

### 글꼴 사용자 지정 대화 상자

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_alfScreen[MAX_CHARSET]` | LOGFONTW | 디스플레이 글꼴 | - |
| `m_alfPrint[MAX_CHARSET]` | LOGFONTW | 프린터 글꼴 | - |
| `m_bFixedPitchFont` | bool | **고정 폭 글꼴만 표시** | - |
| `m_bUsePrinterFont` | bool | **아래 목록에 기본 프린터 글꼴 포함** | [`cfg.Font.UsePrinterFont`](../../macro/font_prop/use_printer_font) |
| `m_bSameFontPrint` | bool | **화면 글꼴을 프린터 글꼴로 사용** | [`cfg.Font.SameFontPrint`](../../macro/font_prop/same_font_print) |

### 링크 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nAS` | UINT | **활성 문자열** - **HTML 문자 참조** 및 기타 옵션 | [`cfg.Highlight.HighlightCharRef`](../../macro/highlight_prop/highlight_char_ref) |
| `m_bRememberVisitedLinks` | bool | **방문한 링크 기억** | - |
| `m_abUrlChar[128]` | BYTE | **이 문자들을 인식**, **끝에 허용되지 않는 문자** | [`cfg.Link.URLCharacters`](../../macro/link_prop/url_characters), [`cfg.Link.URLCharactersNotEnd`](../../macro/link_prop/url_characters_not_end) |
| `m_bLinkDblclick` | bool | **더블 클릭만 사용** | [`cfg.Link.DoubleClickOnly`](../../macro/link_prop/double_click_only) |
| `m_bDBCharUrl` | bool | **URI와 이메일 주소에 전각 유니코드 문자 포함 가능** | [`cfg.Link.DBCharURL`](../../macro/link_prop/dbc_har_url) |
| `m_bKanaUrl` | bool | **URI와 이메일 주소에 반각 유니코드 문자 포함 가능** | [`cfg.Link.KanaURL`](../../macro/link_prop/kana_url) |

### 탭/들여쓰기 대화 상자

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nTabSpace` | int | **탭 열** | [`cfg.Indent.TabColumns`](../../macro/indent_prop/tab_columns) |
| `m_bInsertSpacesTab` | bool | **탭 대신 공백 삽입** | [`cfg.Indent.InsertSpaces`](../../macro/indent_prop/insert_spaces) |
| `m_chIndentBegin` | WCHAR | **들여쓰기 시작** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_chIndentEnd` | WCHAR | **들여쓰기 끝** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_chEndOfStatement` | WCHAR | **구문의 끝** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |
| `m_nIndentSpace` | int | **들여쓰기 열** | [`cfg.Indent.IndentColumns`](../../macro/indent_prop/indent_columns) |
| `m_bRegexIndent` | BYTE | **정규식 사용** | [`cfg.Indent.RegExp`](../../macro/indent_prop/reg_exp) |
| `m_bAutoIndent` | bool | **자동 들여쓰기 활성화** | [`cfg.Indent.AutoIndent`](../../macro/indent_prop/auto_indent) |
| `m_bWrapIndent` | BYTE | **줄 바꿈 들여쓰기** | [`cfg.Indent.WrapIndent`](../../macro/indent_prop/wrap_indent) |
| `m_szRegexIgnoreIndent[MAX_REGEX_INDENT]` | WCHAR | **(정규식) 다음 무시** | [`cfg.Indent.IgnoreAfter`](../../macro/indent_prop/ignore_after) |
| `m_szRegexIndentBegin[MAX_REGEX_INDENT]` | WCHAR | **들여쓰기 시작** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_szRegexIndentEnd[MAX_REGEX_INDENT]` | WCHAR | **들여쓰기 끝** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_szRegexIndentStatement[MAX_REGEX_INDENT]` | WCHAR | **구문의 끝** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |

### 줄 바꿈 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_bWordWrap` | bool | **단어 단위 줄 바꿈** | [`cfg.Wrap.WordWrap`](../../macro/wrap_prop/word_wrap) |
| `m_bKinsokuWrap` | bool | **다음 문자 줄 바꿈 처리** | [`cfg.Wrap.Kinsoku`](../../macro/wrap_prop/kinsoku) |
| `m_bWordWrapMark` | bool | **기호 뒤 단어 단위 줄 바꿈 사용** | [`cfg.Wrap.WordWrapAfterMarks`](../../macro/wrap_prop/word_wrap_after_marks) |
| `m_szKinsokuBegin[MAX_KINSOKU_BEGIN]` | WCHAR | **줄 시작에 허용 안 함** | [`cfg.Wrap.KinsokuBegin`](../../macro/wrap_prop/kinsoku_begin) |
| `m_szKinsokuEnd[MAX_KINSOKU_END]` | WCHAR | **줄 끝에 허용 안 함** | [`cfg.Wrap.KinsokuEnd`](../../macro/wrap_prop/kinsoku_end) |

### 줄 바꿈 없음 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_bFaceWrap` | bool | **줄 바꿈 없는 단어 활성화** | [`cfg.NoWrap.Enabled`](../../macro/no_wrap_prop/enabled) |

### 편집 기호 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_bShowUserDefinedGuides` | bool | **사용자 지정 가이드 보이기** | [`cfg.Mark.ShowUserDefinedGuides`](../../macro/mark_prop/show_user_defined_guides) |
| `m_bTrackChanges` | bool | **변경/저장된 줄 강조 표시** | - |
| `m_bShowIndentGuides` | bool | **들여쓰기 가이드 보이기** | [`cfg.Mark.ShowIndentGuides`](../../macro/mark_prop/show_indent_guides) |
| `m_bShowEOF` | bool | **파일의 끝 보이기** | [`cfg.Mark.ShowEOF`](../../macro/mark_prop/show_eof) |
| `m_bShowCR` | bool | **개행 문자 표시** | [`cfg.Mark.ShowReturns`](../../macro/mark_prop/show_returns) |
| `m_bShowTab` | bool | **탭 보이기** | [`cfg.Mark.ShowTabs`](../../macro/mark_prop/show_tabs) |
| `m_bCrLfSeparateMark` | bool | **CR과 LF를 다른 편집 기호로 보이기** | [`cfg.Mark.CrLfDifferent`](../../macro/mark_prop/cr_lf_different) |
| `m_bShowDbSpace` | bool | **넓은 공백 보이기** | [`cfg.Mark.ShowDBSpaces`](../../macro/mark_prop/show_db_spaces) |
| `m_bShowSpace` | bool | **공백 보이기** | [`cfg.Mark.ShowSpaces`](../../macro/mark_prop/show_spaces) |
| `m_bShowControl` | bool | **컨트롤 문자 보이기** | [`cfg.Mark.ShowControlCharacters`](../../macro/mark_prop/show_control_characters) |

### 스크롤 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_ptShowScrollBar` | POINT | **가로 스크롤 바**, **세로 스크롤 바** | [`cfg.Scroll.HorizontalBar`](../../macro/scroll_prop/horizontal_bar), [`cfg.Scroll.VerticalBar`](../../macro/scroll_prop/vertical_bar) |
| `m_byteMinimapAspectPercent` | BYTE | **미니맵** - **가로 세로 비율** | - |
| `m_byteScrollFlags` | BYTE | 세로 스크롤 바의 마커와 미니맵 | - |
| `m_bShowOneLineAbove` | bool | **커서 위/아래에 항상 1줄 표시** | - |
| `m_byteMinimapZoomPercent` | BYTE | **미니맵** - **줌** | - |
| `m_bShowScrollOnlyActive` | bool | **활성 창에서만 스크롤 바 보이기** | [`cfg.Scroll.ShowOnlyActive`](../../macro/scroll_prop/show_only_active) |
| `m_byteSmoothScrollSpeed` | BYTE | **속도** | [`cfg.Scroll.SmoothSpeed`](../../macro/scroll_prop/smooth_speed) |
| `m_bHorzGrid` | bool | **가로 눈금** | [`cfg.Scroll.HorizontalGrid`](../../macro/scroll_prop/horizontal_grid) |
| `m_bPageVScroll` | bool | **항상 1 페이지 세로 스크롤 활성화** | [`cfg.Scroll.VerticalPage`](../../macro/scroll_prop/vertical_page) |
| `m_bPageHScroll` | bool | **항상 1 페이지 가로 스크롤 활성화** | [`cfg.Scroll.HorizontalPage`](../../macro/scroll_prop/horizontal_page) |
| `m_bHalfPageScroll` | bool | **1/2 페이지 스크롤** | [`cfg.Scroll.HalfPage`](../../macro/scroll_prop/half_page) |
| `m_bMoveCursorScroll` | bool | **스크롤링으로 커서 이동** | [`cfg.Scroll.MoveCursorScroll`](../../macro/scroll_prop/move_cursor_scroll) |
| `m_bHorzLine` | bool | **가로 줄** | [`cfg.Scroll.HorizontalLine`](../../macro/scroll_prop/horizontal_line) |
| `m_bVertLine` | bool | **세로 줄** | [`cfg.Scroll.VerticalLine`](../../macro/scroll_prop/vertical_line) |
| `m_byteScrollFlagsEx` | BYTE | **2줄 스크롤** 및 기타 옵션 | [`cfg.Scroll.DoubleLineScroll`](../../macro/scroll_prop/double_line_scroll) |
| `m_bFastKeyRepeat` | bool | **빠른 커서 움직임** | [`cfg.Scroll.FastCursorMove`](../../macro/scroll_prop/fast_cursor_move) |
| `m_bSmoothScroll` | bool | **부드럽게 스크롤** | [`cfg.Scroll.Smooth`](../../macro/scroll_prop/smooth) |

### 파일 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nEncodingRead` | int | **여는 인코딩** | [`cfg.File.Encoding`](../../macro/file_prop/encoding) |
| `m_bPreferUtf8` | bool | **UTF-8 선호** | - |
| `m_nCheckFileChanged` | BYTE | **다른 프로그램에 의해 변경됨** | [`cfg.File.CheckFileChanged`](../../macro/file_prop/check_file_changed) |
| `m_bCheckFileDeleted` | bool | **파일이 삭제되면 확인** | - |
| `m_bPromptInvalidChar` | bool | **잘못된 문자가 있으면 확인** | [`cfg.File.PromptInvalid`](../../macro/file_prop/prompt_invalid) |
| `m_byteDetectSV` | BYTE | **감지할 CSV 파일** (1), **감지할 CSV 파일** (2), **감지할 CSV 파일** (3) | [`cfg.File.DetectCSV`](../../macro/file_prop/detect_csv), [`cfg.File.DetectTSV`](../../macro/file_prop/detect_tsv), [`cfg.File.DetectDSV`](../../macro/file_prop/detect_dsv) |
| `m_bNotepadDiary` | bool | **메모장 호환 가능 다이어리** | [`cfg.File.NotepadDiary`](../../macro/file_prop/notepad_diary) |
| `m_bPromptNullFile` | bool | **Null 문자가 있으면 확인** | [`cfg.File.PromptNull`](../../macro/file_prop/prompt_null) |
| `m_bytePromptCrLf` | BYTE | **일관되지 않은 개행 문자 확인** | [`cfg.File.PromptInconsistentReturns`](../../macro/file_prop/prompt_inconsistent_returns) |
| `m_bFullPath` | bool | **전체 경로와 함께 파일 이름 보이기** | [`cfg.File.ShowFullPath`](../../macro/file_prop/show_full_path) |
| `m_bDetectUnicode` | bool | **유니코드 서명 감지 (BOM)** | [`cfg.File.DetectUnicodeSignature`](../../macro/file_prop/detect_unicode_signature) |
| `m_bNoFullPathIfNotActive` | bool | **활성화 중이 아닐 경우 전체 경로 제외** | [`cfg.File.NoFullPathIfNotActive`](../../macro/file_prop/no_full_path_if_not_active) |
| `m_bDetectUTF8` | bool | **UTF-8 감지** | [`cfg.File.DetectUTF8`](../../macro/file_prop/detect_utf8) |
| `m_bDetectCharset` | bool | **HTML/XML 문자 집합 감지** | [`cfg.File.DetectCharset`](../../macro/file_prop/detect_charset) |
| `m_bDetectAll` | bool | **모두 감지** | [`cfg.File.DetectAll`](../../macro/file_prop/detect_all) |

### 새 파일 상세 정보 대화 상자

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nEncodingNew` | UINT | **인코딩** | [`cfg.FileNew.Encoding`](../../macro/file_new_prop/encoding) |
| `m_nCrLfNew` | BYTE | **개행 문자** | [`cfg.FileNew.ReturnMethod`](../../macro/file_new_prop/return_method) |
| `m_bNewTemplate` | bool | **서식 파일 사용** | [`cfg.FileNew.UseTemplate`](../../macro/file_new_prop/use_template) |
| `m_bInitialFolder` | bool | **초기 폴더 설정** | [`cfg.FileNew.SetInitialFolder`](../../macro/file_new_prop/set_initial_folder) |
| `m_bSignatureNew` | bool | **유니코드 서명(BOM) 추가** | [`cfg.FileNew.UnicodeSignature`](../../macro/file_new_prop/unicode_signature) |
| `m_szInitialFolder[MAX_PATH]` | WCHAR | **초기 폴더** | [`cfg.FileNew.InitialFolder`](../../macro/file_new_prop/initial_folder) |
| `m_szTemplateFile[MAX_PATH]` | WCHAR | **서식 파일** | [`cfg.FileNew.TemplateFile`](../../macro/file_new_prop/template_file) |

### 저장 세부 정보 대화 상자

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nEncodingWrite` | int | **인코딩** | [`cfg.FileSave.Encoding`](../../macro/file_save_prop/encoding) |
| `m_nCrLfWrite` | BYTE | **개행 문자** | [`cfg.FileSave.ReturnMethod`](../../macro/file_save_prop/return_method) |
| `m_bEnsureFinalNL` | bool | **각 파일의 끝에 항상 개행 문자 넣기** | - |
| `m_bSaveAsNameEntity` | bool | **명명된 엔터티 참조 사용** | [`cfg.FileSave.NamedEntity`](../../macro/file_save_prop/named_entity) |
| `m_byteUntitled` | BYTE | **제목 없음 문서 자동 이름 지정** | [`cfg.FileSave.NameUntitled`](../../macro/file_save_prop/name_untitled) |
| `m_bPromptRename` | bool | **이름을 바꿀 때 이전 파일을 삭제하기 전에 확인** | [`cfg.FileSave.PromptRename`](../../macro/file_save_prop/prompt_rename) |
| `m_bSaveTabToSpace` | bool | **탭을 공백으로 저장** | [`cfg.FileSave.TabsAsSpaces`](../../macro/file_save_prop/tabs_as_spaces) |
| `m_bSaveInsertCR` | bool | **저장 시 개행 문자 삽입** | [`cfg.FileSave.InsertReturns`](../../macro/file_save_prop/insert_returns) |
| `m_bDeleteEmpty` | bool | **저장 시 비어 있는 파일 삭제** | [`cfg.FileSave.DeleteEmpty`](../../macro/file_save_prop/delete_empty) |
| `m_bSaveNotModified` | bool | **항상 저장 활성화** | [`cfg.FileSave.AlwaysEnabled`](../../macro/file_save_prop/always_enabled) |
| `m_bSignatureWrite` | bool | **유니코드 서명(BOM) 추가** | [`cfg.FileSave.UnicodeSignature`](../../macro/file_save_prop/unicode_signature) |
| `m_byteDeleteSpaceEnd` | BYTE | **줄의 마지막에서 공백 삭제** | [`cfg.FileSave.DeleteSpacesAtEnd`](../../macro/file_save_prop/delete_spaces_at_end) |
| `m_bSaveAsEntity` | bool | **유니코드를 HTML/XML 문자 참조로 저장** | [`cfg.FileSave.NumericEntity`](../../macro/file_save_prop/numeric_entity) |
| `m_szDefExt[MAX_DEF_EXT]` | WCHAR | **기본 확장자** | [`cfg.FileSave.DefaultExtension`](../../macro/file_save_prop/default_extension) |

### 자동 저장 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nAutoSaveTime` | UINT | **분** | [`cfg.AutoSave.Interval`](../../macro/auto_save_prop/interval) |
| `m_bAutoSave` | bool | **자동 저장** | [`cfg.AutoSave.Enabled`](../../macro/auto_save_prop/enabled) |
| `m_bAutoSaveFolder` | bool | **자동 저장 폴더에 저장** | [`cfg.AutoSave.SaveToFolder`](../../macro/auto_save_prop/save_to_folder) |
| `m_bRenameAutoSave` | bool | **같은 파일 이름이 존재할 경우 이름 변경** | [`cfg.AutoSave.RenameIfSameNameExists`](../../macro/auto_save_prop/rename_if_same_name_exists) |
| `m_szAutoSavePath[MAX_PATH]` | WCHAR | **자동 저장 폴더** | [`cfg.AutoSave.Folder`](../../macro/auto_save_prop/folder) |

### 백업 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_bUseRecycleBin` | bool | **백업을 위하여 휴지통 사용** | [`cfg.Backup.UseRecycleBin`](../../macro/backup_prop/use_recycle_bin) |
| `m_bBackupFolder` | bool | **백업 폴더에 백업 저장** | [`cfg.Backup.SaveToFolder`](../../macro/backup_prop/save_to_folder) |
| `m_bFolderIfRecycleFailed` | bool | **휴지통 이용이 불가능할 경우 백업 폴더에 저장** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../../macro/backup_prop/save_to_folder_if_recycle_failed) |
| `m_bRenameBackup` | BYTE | **같은 파일 이름이 존재할 경우 이름 변경** | [`cfg.Backup.RenameIfSameNameExists`](../../macro/backup_prop/rename_if_same_name_exists) |
| `m_bBackupSame` | bool | **같은 폴더에 백업 저장** | [`cfg.Backup.SaveToSameFolder`](../../macro/backup_prop/save_to_same_folder) |
| `m_szBackupPath[MAX_PATH]` | WCHAR | **백업 폴더** | [`cfg.Backup.Folder`](../../macro/backup_prop/folder) |

### 맞춤법 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_bSpellQuote` | bool | **인용된 줄** | [`cfg.Spell.Quote`](../../macro/spell_prop/quote) |
| `m_bSpellSingleQuotes` | bool | **작은따옴표로 묶인 문자열** | [`cfg.Spell.SingleQuotes`](../../macro/spell_prop/singlequotes) |
| `m_bSpellDoubleQuotes` | bool | **큰따옴표로 묶인 문자열** | [`cfg.Spell.DoubleQuotes`](../../macro/spell_prop/doublequotes) |
| `m_bSpellComment` | bool | **주석** | [`cfg.Spell.Comment`](../../macro/spell_prop/comment) |
| `m_bSpellScript` | bool | **스크립트** | [`cfg.Spell.Script`](../../macro/spell_prop/script) |
| `m_bSpellInTag` | bool | **태그** | [`cfg.Spell.InTag`](../../macro/spell_prop/intag) |
| `m_bSpellHilite` | bool | **강조 표시된 텍스트** | [`cfg.Spell.Highlight`](../../macro/spell_prop/highlight) |
| `m_bSpellHyperlink` | bool | **하이퍼링크** | [`cfg.Spell.Hyperlink`](../../macro/spell_prop/hyperlink) |
| `m_bSpellRest` | bool | **지정되지 않은 텍스트** | [`cfg.Spell.Rest`](../../macro/spell_prop/rest) |
| `m_bSpell` | bool | **맞춤법 확인** | [`cfg.Spell.Enabled`](../../macro/spell_prop/enabled) |
| `m_bSpellCamelCase` | bool | **CamelCase 지원** | [`cfg.Spell.CamelCase`](../../macro/spell_prop/camelcase) |

### 인쇄 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_nPrinterMarginTop` | int | 용지의 위쪽 여백 | - |
| `m_nPrinterMarginBottom` | int | 용지의 아래쪽 여백 | - |
| `m_nPrinterMarginLeft` | int | 용지의 왼쪽 여백 | - |
| `m_nLineSpacePrint` | char | **줄 사이 공백** | [`cfg.Print.LineSpace`](../../macro/print_prop/line_space) |
| `m_bWrapPagePrint` | bool | **인쇄 시 페이지 기준 줄 바꿈** | [`cfg.Print.WrapPage`](../../macro/print_prop/wrap_page) |
| `m_nPrinterMarginRight` | int | 용지의 오른쪽 여백 | - |
| `m_bEnableHeader` | bool | 머리글을 인쇄할지 여부 | - |
| `m_bEnableFooter` | bool | 바닥글을 인쇄할지 여부 | - |
| `m_bPrintLineNum` | bool | **줄 번호 인쇄** | [`cfg.Print.ShowLineNumbers`](../../macro/print_prop/show_line_numbers) |
| `m_bIgnoreColorPrint` | bool | **색과 밑줄 무시** | [`cfg.Print.IgnoreColor`](../../macro/print_prop/ignore_color) |
| `m_bPrintSeparatingLines` | bool | **구분선 그리기** | [`cfg.Print.DrawSeparatingLines`](../../macro/print_prop/draw_separating_lines) |
| `m_szHeader[MAX_HEADER]` | WCHAR | **머리글** | [`cfg.Print.Header`](../../macro/print_prop/header) |
| `m_szFooter[MAX_FOOTER]` | WCHAR | **바닥글** | [`cfg.Print.Footer`](../../macro/print_prop/footer) |

### 언어 서버 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_byteLsp` | BYTE | **언어 서버 프로토콜 활성**, **문서 유형**, **호버 도구 설명 표시**, **완성 목록 표시** | [`cfg.LanguageServer.Enabled`](../../macro/language_server_prop/enabled), [`cfg.LanguageServer.Type`](../../macro/language_server_prop/type), [`cfg.LanguageServer.ShowTooltip`](../../macro/language_server_prop/show_tooltip), [`cfg.LanguageServer.ShowCompletionList`](../../macro/language_server_prop/show_completion_list) |

### 구문 검사 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_byteValidator` | BYTE | 페이지의 모든 설정 | - |

### 문자 검사 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_byteCharCheck` | BYTE | 페이지의 모든 확인란 | [`cfg.FileSave.PromptUnicode`](../../macro/file_save_prop/prompt_unicode) |

### AI 지원 페이지

| 멤버 | 형식 | 설정 | 매크로 속성 |
| --- | --- | --- | --- |
| `m_byteAiAssistOutput` | BYTE | **출력 길이** | - |
| `m_byteAiAssistInput` | BYTE | **입력 길이** | - |
| `m_byteAiAssistConfPercent` | BYTE | **신뢰 수준** | - |
| `m_byteAiAssistFlags` | BYTE | **AI 보조 글쓰기 사용** 및 기타 옵션 | - |

## 값

상수의 이름은 `plugin.h`에 정의되어 있습니다. 상수가 없으면 숫자를 사용하십시오.

| 멤버 | 값 |
| --- | --- |
| `m_nWrapMode` | `WRAP_NONE`, `WRAP_BY_CHAR`, `WRAP_BY_WINDOW`, `WRAP_BY_PAPER` |
| `m_byteShowLineNum` | `LINE_NUM_SHOW`, `LINE_NUM_ZERO_BASE`의 조합 |
| `m_ptShowScrollBar` | `x`는 가로 스크롤 바, `y`는 세로 스크롤 바입니다. 0: 표시하지 않음, 1: 필요할 때만 표시, 2: 항상 표시 |
| `m_nEncodingRead`, `m_nEncodingNew`, `m_nEncodingWrite` | 인코딩입니다. [인코딩 상수](../const/encoding)를 참조하십시오. |
| `m_nCrLfNew` | 0: CR+LF, 1: CR만, 2: LF만 |
| `m_nCrLfWrite` | 0: 변경하지 않음, 1: CR+LF, 2: CR만, 3: LF만 |
| `m_nCheckFileChanged` | `CHECK_FILE_CHANGED_NONE`, `CHECK_FILE_CHANGED_PROMPT`, `CHECK_FILE_CHANGED_AUTO`, `CHECK_FILE_CHANGED_EXCLUSIVE` |
| `m_bytePromptCrLf` | `PROMPT_CRLF_NONE`, `PROMPT_CRLF_PROMPT`, `PROMPT_CRLF_NO_BINARY` |
| `m_byteDetectSV` | **CSV 형식** 목록의 처음 8개 형식에 각각 한 비트씩 해당합니다. 기본 목록에서는 1이 CSV, 2가 TSV, 4가 사용자 정의 구분 기호입니다 |
| `m_nMaxFindHilite` | **검색 색상** 수에서 1을 뺀 값. -1은 검색 색상을 사용하지 않음을 의미합니다 |
| `m_byteUntitled` | `UNTITLED_NAME`, `UNTITLED_NO_SEQ_NUM`의 조합 |
| `m_byteDeleteSpaceEnd` | `DELETE_SPACE_END_NO`, `DELETE_SPACE_END_YES`, `DELETE_SPACE_END_EXCEPT_CURSOR` |
| `m_bRenameBackup` | `RENAME_BACKUP_ENABLED`, `RENAME_BACKUP_DATETIME`, `BACKUP_ATTR_HIDDEN`, `BACKUP_ATTR_READONLY`의 조합 |
| `m_byteDefHighlight` | `DEF_HIGHLIGHT_NONE`: 사용자가 정의한 문자열만, `DEF_HIGHLIGHT_ONLY`: 기본 키워드만, `DEF_HIGHLIGHT_ADD`: 둘 다 |
| `m_nSpecialSyntax` | `SPECIAL_SYNTAX_NONE`, `SPECIAL_SYNTAX_HTML`, `SPECIAL_SYNTAX_HTML_EMBEDDED`, `SPECIAL_SYNTAX_MARKDOWN` |
| `m_bQuoteType` | `QUOTE_SINGLE`, `QUOTE_DOUBLE`, `QUOTE_CONTINUE`의 조합 |
| `m_wParenPairBits` | 페이지의 목록에 있는 각 쌍에 1비트씩 사용합니다. 최하위 비트가 첫 번째 쌍입니다. |
| `m_bRegexIndent` | `REGEX_INDENT_NONE`, `REGEX_INDENT_ALLOW_ALL`, `REGEX_INDENT_NL_ONLY` |
| `m_abUrlChar` | ASCII 문자마다 값이 하나씩 있습니다. 0: 링크에 포함되지 않음, 1: 링크에 포함됨, 2: 링크에 포함되지만 끝에는 올 수 없음 |
| `m_byteScrollFlags` | `SCROLL_FLAG_MARKS`, `SCROLL_FLAG_SHOW_MODIFIED`, `SCROLL_FLAG_SHOW_BOOKMARKS`, `SCROLL_FLAG_SHOW_FIND`, `SCROLL_FLAG_SHOW_CARET`, `SCROLL_FLAG_MINIMAP`, `SCROLL_FLAG_SHOW_ENTIRE`, `SCROLL_FLAG_SHOW_ARROWS`의 조합 |
| `m_byteScrollFlagsEx` | `SCROLL_FLAG_EX_SCROLL_2_LINES`, `SCROLL_FLAG_EX_3D_LOOK`, `SCROLL_FLAG_EX_MINIMAP_HOVER`의 조합 |
| `m_nPrinterMarginTop` 및 다른 세 여백 | 1/1000인치 단위 |
| `m_alfScreen`, `m_alfPrint` | 문자 집합마다 글꼴이 하나씩 있습니다. 인덱스는 `CHARSET_DEFAULT`, `CHARSET_JAPANESE`와 같은 상수입니다. |
| `m_byteLsp` | `LSP_ENABLED`, `LSP_SHOW_TOOLTIP`, `LSP_SHOW_COMPLETION_LIST` 및 `LSP_TYPE_PYTHON`과 같은 상수 하나의 조합 |
| `m_byteValidator` | `VALIDATOR_ENABLED`, `VALIDATOR_TYPE_JSON`과 같은 상수 하나 및 `VALIDATOR_SHOW_NONE`, `VALIDATOR_SHOW_OPENED`, `VALIDATOR_SHOW_ON_ERRORS` 중 하나의 조합 |
| `m_byteCharCheck` | `CC_INVALID`, `CC_CHECK_SAVING`, `CC_INVISIBLE`, `CC_CONTROL`, `CC_SURROGATE`, `CC_USER_DEFINED`, `CC_ACCEPT_USER_DEFINED`의 조합 |
| `m_byteAiAssistFlags` | `AI_ASSIST_FLAG_ENABLED`, `AI_ASSIST_FLAG_ONLY_FORCED`, `AI_ASSIST_FLAG_DONT_SHOW_AFTER`, `AI_ASSIST_FLAG_SHOW_CONFIDENT`, `AI_ASSIST_SET_TEMPERATURE`의 조합 |
| `m_byteAiAssistConfPercent`, `m_byteAiAssistInput`, `m_byteAiAssistOutput` | 0은 기본값을 뜻합니다. 기본값은 순서대로 70, 3, 5입니다. |

## 참조

- [EmEditor의 설정 (튜토리얼)](../tutorial/editor_settings)
- [구성의 모든 설정](../../macro/config/settings_list)
- [Editor\_GetConfigW](../macro/editor_getconfigw)
- [Editor\_EnumConfig](../macro/editor_enumconfig)
