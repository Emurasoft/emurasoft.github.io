# 인라인 함수

이 함수들은 `plugin.h`에 정의되어 있습니다. 대부분의 함수 페이지에는 예시가 있습니다. [작업에 맞는 함수 찾기](../tutorial/find_function)에서는 작업별로 함수를 소개합니다.

| 인라인 함수 | 설명 |
| --- | --- |
| [Editor\_ActivateTemp](editor_activatetemp) | 임시 텍스트를 활성화합니다. |
| [Editor\_AddRef](editor_addref) | 플러그 인의 참조 수를 증가시킵니다. |
| [Editor\_AutoFill](editor_autofill) | CSV 문서에서 자동 채우기 또는 빠른 채우기 작업을 수행합니다. |
| [Editor\_BatchFindInFiles](editor_batchfindinfiles) | 지정한 경로의 여러 파일에서 여러 문자열을 검색합니다. |
| [Editor\_BatchFindReplace](editor_batchfindreplace) | 여러 문자열을 검색하거나 바꿉니다. |
| [Editor\_BatchReplaceInFiles](editor_batchreplaceinfiles) | 지정한 위치의 여러 파일에서 여러 문자열을 바꿉니다. |
| [Editor\_CloseTemp](editor_closetemp) | 임시 텍스트를 닫습니다. |
| [Editor\_Compare](editor_compare) | 두 파일을 비교합니다. |
| [Editor\_Convert](editor_convert) | 문자를 변환합니다. |
| [Editor\_ConvertCsv](editor_convertcsv) | 현재 문서의 CSV 형식을 변환합니다. |
| [Editor\_CustomBarOpen](editor_custombaropen) | 사용자 지정 바를 엽니다. |
| [Editor\_CustomBarClose](editor_custombarclose) | 사용자 지정 바를 닫습니다. |
| [Editor\_DevToView](editor_devtoview) | 지정한 위치의 장치(클라이언트) 좌표를 표시 좌표로 변환합니다. |
| [Editor\_DocGetConfigA](editor_docgetconfiga) | 지정한 문서에 선택된 구성 이름을 ANSI 문자열로 가져옵니다. |
| [Editor\_DocGetConfigW](editor_docgetconfigw) | 지정한 문서에 선택된 구성 이름을 유니코드 문자열로 가져옵니다. |
| [Editor\_DocGetLines](editor_docgetlines) | 지정한 문서의 줄 수를 가져옵니다. |
| [Editor\_DocGetModified](editor_docgetmodified) | 지정한 문서의 텍스트 수정 상태를 가져옵니다. |
| [Editor\_DocInfo](editor_docinfo) | EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. |
| [Editor\_DocInfoEx](editor_docinfoex) | EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. |
| [Editor\_DocSaveFileA](editor_docsavefilea) | 지정한 문서의 텍스트를 지정한 파일에 저장합니다(ANSI). |
| [Editor\_DocSaveFileW](editor_docsavefilew) | 지정한 문서의 텍스트를 지정한 파일에 저장합니다(유니코드). |
| [Editor\_DocSetConfigA](editor_docsetconfiga) | 지정한 문서를 ANSI 문자열로 지정한 구성으로 변경합니다. |
| [Editor\_DocSetConfigW](editor_docsetconfigw) | 지정한 문서를 유니코드 문자열로 지정한 구성으로 변경합니다. |
| [Editor\_DoIdle](editor_doidle) | 도구 모음, 창 제목, 탭 등을 새로 고칩니다. |
| [Editor\_EditColumn](editor_editcolumn) | 현재 CSV 문서의 지정한 열을 이동, 복사, 삭제 또는 결합합니다. |
| [Editor\_EditTemp](editor_edittemp) | 임시 텍스트를 새 문서로 엽니다. |
| [Editor\_EnumConfig](editor_enumconfig) | 사용 가능한 구성을 열거합니다. |
| [Editor\_EnumHighlight](editor_enumhighlight) | 강조 표시할 문자열을 열거합니다. |
| [Editor\_EmptyUndoBuffer](editor_emptyundobuffer) | 실행 취소 및 다시 실행 명령의 버퍼를 비웁니다. |
| [Editor\_ExecCommand](editor_execcommand) | 지정한 명령을 실행합니다. |
| [Editor\_ExecPlugin](editor_execplugin) | 지정한 플러그 인을 실행합니다. |
| [Editor\_ExtractFrequent](editor_extractfrequent) | 자주 사용하는 문자열을 새 문서로 추출합니다. |
| [Editor\_Filter](editor_filter) | 지정한 문자열과 설정으로 문서를 필터링합니다. |
| [Editor\_FindA](editor_finda) | ANSI 문자열을 검색합니다. |
| [Editor\_FindInFiles](editor_findinfiles) | 지정한 경로의 여러 파일에서 문자열을 검색합니다. |
| [Editor\_FindInFilesA](editor_findinfilesa) | 지정한 경로의 여러 파일에서 ANSI 문자열을 검색합니다. |
| [Editor\_FindInFilesW](editor_findinfilesw) | 지정한 경로의 여러 파일에서 유니코드 문자열을 검색합니다. |
| [Editor\_FindRegex](editor_findregex) | 문자열에서 정규식을 검색합니다. |
| [Editor\_FindReplace](editor_findreplace) | 문자열을 검색하거나 바꿉니다. |
| [Editor\_FindW](editor_findw) | 유니코드 문자열을 검색합니다. |
| [Editor\_Free](editor_free) | 지정한 플러그 인을 해제합니다. |
| [Editor\_GetAccelArray](editor_getaccelarray) | 바로 가기 키의 배열을 가져옵니다. |
| [Editor\_GetActiveString](editor_getactivestring) | 활성 문자열을 가져옵니다. |
| [Editor\_GetAnchorPos](editor_getanchorpos) | 선택 영역의 시작점을 가져옵니다. |
| [Editor\_GetAttr](editor_getattr) | 지정한 위치의 구성과 속성을 가져옵니다. |
| [Editor\_GetCaretPos](editor_getcaretpos) | 현재 커서 위치를 가져옵니다. |
| [Editor\_GetCell](editor_getcell) | 지정한 셀의 유니코드 텍스트를 가져옵니다. |
| [Editor\_GetClip](editor_getclip) | 클립보드 기록의 지정한 위치에 있는 텍스트를 가져옵니다. |
| [Editor\_GetClipPos](editor_getclippos) | 클립보드 기록에서의 현재 위치를 가져옵니다. |
| [Editor\_GetCmdID](editor_getcmdid) | 플러그 인 명령 ID를 가져옵니다. |
| [Editor\_GetColor](editor_getcolor) | 지정한 부분의 텍스트 색, 배경색 및 스타일을 가져옵니다. |
| [Editor\_GetColumn](editor_getcolumn) | CSV 모드에서 텍스트의 열을 가져옵니다. |
| [Editor\_GetConfigA](editor_getconfiga) | 선택된 구성 이름을 ANSI 문자열로 가져옵니다. |
| [Editor\_GetConfigW](editor_getconfigw) | 선택된 구성 이름을 유니코드 문자열로 가져옵니다. |
| [Editor\_GetDroppedFile](editor_getdroppedfile) | 가장 최근에 끌어다 놓은 파일을 가져옵니다. |
| [Editor\_GetFilter](editor_getfilter) | 현재 문서의 필터 문자열과 설정을 가져옵니다. |
| [Editor\_GetLineA](editor_getlinea) | 지정한 줄의 ANSI 텍스트를 가져옵니다. |
| [Editor\_GetLines](editor_getlines) | 현재 문서의 줄 수를 가져옵니다. |
| [Editor\_GetLineW](editor_getlinew) | 지정한 줄의 유니코드 텍스트를 가져옵니다. |
| [Editor\_GetMargin](editor_getmargin) | 여백 크기를 가져옵니다. |
| [Editor\_GetModified](editor_getmodified) | 텍스트의 수정 상태를 가져옵니다. |
| [Editor\_GetMultiSel](editor_getmultisel) | 다중 선택을 사용할 수 있을 때 지정한 선택 영역의 정보를 가져옵니다. |
| [Editor\_GetOutlineLevel](editor_getoutlinelevel) | 지정한 논리 줄의 개요 수준을 가져옵니다. |
| [Editor\_GetOutputString](editor_getoutputstring) | 출력 모음의 텍스트를 가져옵니다. |
| [Editor\_GetPageSize](editor_getpagesize) | 페이지 크기를 가져옵니다. |
| [Editor\_GetRef](editor_getref) | 지정한 플러그 인의 참조 수를 가져옵니다. |
| [Editor\_GetRedraw](editor_getredraw) | EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 하는 플래그를 가져옵니다. |
| [Editor\_GetScrollPos](editor_getscrollpos) | 스크롤 막대의 현재 위치를 가져옵니다. |
| [Editor\_GetSelEnd](editor_getselend) | 선택 영역의 끝 문자 위치를 가져옵니다. |
| [Editor\_GetSelLength](editor_getsellength) | 선택한 텍스트의 길이를 가져옵니다. |
| [Editor\_GetSelStart](editor_getselstart) | 선택 영역의 시작 문자 위치를 가져옵니다. |
| [Editor\_GetSelTextA](editor_getseltexta) | 선택한 ANSI 텍스트를 가져옵니다. |
| [Editor\_GetSelTextW](editor_getseltextw) | 선택한 유니코드 텍스트를 가져옵니다. |
| [Editor\_GetSelType](editor_getseltype) | 선택 상태의 유형을 가져옵니다. |
| [Editor\_GetSelTypeEx](editor_getseltypeex) | 선택 상태의 유형을 가져옵니다. |
| [Editor\_GetStatusA](editor_getstatusa) | 상태 표시줄에 표시된 ANSI 텍스트를 가져옵니다. |
| [Editor\_GetStatusW](editor_getstatusw) | 상태 표시줄에 표시된 유니코드 텍스트를 가져옵니다. |
| [Editor\_GetTextW](editor_gettextw) | 문서의 텍스트를 가져옵니다. |
| [Editor\_GetUnicodeName](editor_getunicodename) | 지정한 문자 또는 문자열의 유니코드 이름을 가져옵니다. |
| [Editor\_GetVersion](editor_getversion) | 버전 번호를 반환합니다. |
| [Editor\_GetVersionEx](editor_getversion) | 버전 번호와 제품 유형을 반환합니다. |
| [Editor\_GetWord](editor_getword) | 커서 위치의 단어를 가져옵니다. |
| [Editor\_Help](editor_help) | 도움말의 지정한 페이지를 표시합니다. |
| [Editor\_Info](editor_info) | EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. |
| [Editor\_InsertA](editor_inserta) | 현재 커서 위치에 ANSI 문자열을 삽입합니다. |
| [Editor\_InsertClip](editor_insertclip) | 클립보드 기록의 지정한 위치에 텍스트를 삽입합니다. |
| [Editor\_InsertFileA](editor_insertfilea) | 지정한 파일의 내용을 커서 위치에 삽입합니다(ANSI). |
| [Editor\_InsertFileW](editor_insertfilew) | 지정한 파일의 내용을 커서 위치에 삽입합니다(유니코드). |
| [Editor\_InsertStringA](editor_insertstringa) | 현재 커서 위치에 ANSI 문자열을 삽입합니다. 현재 속성에 따라 기존 문자열을 덮어쓸 수 있습니다. |
| [Editor\_InsertStringW](editor_insertstringw) | 현재 커서 위치에 유니코드 문자열을 삽입합니다. 현재 속성에 따라 기존 문자열을 덮어쓸 수 있습니다. |
| [Editor\_InsertW](editor_insertw) | 현재 커서 위치에 유니코드 문자열을 삽입합니다. |
| [Editor\_IsCharHalfOrFull](editor_ischarhalforfull) | 지정한 문자가 반각 문자인지 전각 문자인지 확인합니다. 지정한 문자열의 너비 합계를 셀 수도 있습니다. |
| [Editor\_Join](editor_join) | 키 열을 지정하여 JOIN 연산과 비슷한 방법으로 두 CSV 문서를 결합하고 새 문서를 만듭니다. |
| [Editor\_KeyboardProp](editor_keyboardprop) | 지정한 명령 ID와 구성의 키보드 속성을 표시합니다. |
| [Editor\_LineFromChar](editor_linefromchar) | 지정한 문자 인덱스(일련 위치)를 포함하는 줄의 인덱스를 가져옵니다. |
| [Editor\_LineIndex](editor_lineindex) | EmEditor에서 지정한 줄의 첫 문자의 문자 인덱스를 가져옵니다. |
| [Editor\_LoadConfigA](editor_loadconfiga) | ANSI 문자열의 이름으로 지정한 구성을 다시 로드합니다. |
| [Editor\_LoadConfigW](editor_loadconfigw) | 유니코드 문자열의 이름으로 지정한 구성을 다시 로드합니다. |
| [Editor\_LoadFileA](editor_loadfilea) | 지정한 파일을 EmEditor로 불러옵니다(ANSI). |
| [Editor\_LoadFileW](editor_loadfilew) | 지정한 파일을 EmEditor로 불러옵니다(유니코드). |
| [Editor\_LogicalToSerial](editor_logicaltoserial) | 논리 좌표를 일련 위치로 변환합니다. |
| [Editor\_LogicalToView](editor_logicaltoview) | 논리 좌표를 표시 좌표로 변환합니다. |
| [Editor\_ManageDuplicates](editor_manageduplicates) | 중복 줄을 삭제하거나 책갈피를 설정합니다. |
| [Editor\_MatchRegex](editor_matchregex) | 문자열이 지정한 정규식과 일치하는지 확인합니다. |
| [Editor\_Numbering](editor_numbering) | 커서 위치 또는 세로 선택 영역에 번호를 삽입합니다. |
| [Editor\_OutputDir](editor_outputdir) | 출력 모음의 현재 디렉터리를 설정합니다. |
| [Editor\_OutputProcess](editor_outputprocess) | 프로그램을 실행하고 그 출력을 출력 모음으로 리디렉션합니다. |
| [Editor\_OutputString](editor_outputstring) | 출력 모음에 문자열을 추가합니다. |
| [Editor\_OverwriteA](editor_overwritea) | 현재 커서 위치의 기존 문자열을 덮어써서 ANSI 문자열을 삽입합니다. |
| [Editor\_OverwriteW](editor_overwritew) | 현재 커서 위치의 기존 문자열을 덮어써서 유니코드 문자열을 삽입합니다. |
| [Editor\_PivotTable](editor_pivottable) | CSV 문서에서 피벗 테이블을 만듭니다. |
| [Editor\_QueryStatus](editor_querystatus) | 명령이 사용 가능한지 여부와 선택(체크)된 상태인지 여부 등 명령의 상태를 조회합니다. |
| [Editor\_QueryString](editor_querystring) | 지정한 명령과 연결된 문자열을 조회합니다. |
| [Editor\_QueryStringEx](editor_querystringex) | 지정한 명령과 연결된 문자열을 조회합니다. 이 인라인 함수는 MAX\_PATH를 넘는 긴 경로를 지원합니다. |
| [Editor\_RearrangeColumns](editor_rearrangecolumns) | CSV 열을 재정렬합니다. |
| [Editor\_Redraw](editor_redraw) | EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 합니다. |
| [Editor\_RegQueryValue](editor_regqueryvalue) | EmEditor 설정에 따라 레지스트리 또는 INI 파일에서 값을 조회합니다. |
| [Editor\_RegSetValue](editor_regsetvalue) | EmEditor 설정에 따라 레지스트리 또는 INI 파일에 값을 설정합니다. |
| [Editor\_Release](editor_release) | 플러그 인의 참조 수를 감소시킵니다. |
| [Editor\_RemoveClip](editor_removeclip) | 클립보드 기록의 지정한 위치에 있는 텍스트를 제거합니다. |
| [Editor\_ReplaceA](editor_replacea) | ANSI 문자열을 바꿉니다. |
| [Editor\_ReplaceW](editor_replacew) | 유니코드 문자열을 바꿉니다. |
| [Editor\_ReplaceInFiles](editor_replaceinfiles) | 지정한 위치의 여러 파일에서 문자열을 바꿉니다. |
| [Editor\_ReplaceInFilesA](editor_replaceinfilesa) | 지정한 위치의 여러 파일에서 ANSI 문자열을 바꿉니다. |
| [Editor\_ReplaceInFilesW](editor_replaceinfilesw) | 지정한 위치의 여러 파일에서 유니코드 문자열을 바꿉니다. |
| [Editor\_RotateClip](editor_rotateclip) | 클립보드 기록에서의 현재 위치를 순환합니다. |
| [Editor\_RunMacro](editor_runmacro) | 매크로를 실행합니다. |
| [Editor\_SaveFileA](editor_savefilea) | 텍스트를 지정한 파일에 저장합니다(ANSI). |
| [Editor\_SaveFileW](editor_savefilew) | 텍스트를 지정한 파일에 저장합니다(유니코드). |
| [Editor\_SaveTemp](editor_savetemp) | 임시 텍스트를 저장합니다. |
| [Editor\_SerialToLogical](editor_serialtological) | 일련 위치를 논리 좌표로 변환합니다. |
| [Editor\_SetAnchorPos](editor_setanchorpos) | 선택 영역의 시작점을 설정합니다. |
| [Editor\_SetCaretPos](editor_setcaretpos) | 커서 위치를 이동합니다. |
| [Editor\_SetCaretPosEx](editor_setcaretposex) | 커서 위치를 이동하고 필요에 따라 선택 영역을 확장합니다. |
| [Editor\_SetCell](editor_setcell) | 지정한 셀의 텍스트를 설정합니다. |
| [Editor\_SetClipPos](editor_setclippos) | 클립보드 기록에서의 현재 위치를 설정합니다. |
| [Editor\_SetColumn](editor_setcolumn) | CSV 모드에서 텍스트의 열을 설정합니다. |
| [Editor\_SetConfigA](editor_setconfiga) | ANSI 문자열로 지정한 구성으로 변경합니다. |
| [Editor\_SetConfigW](editor_setconfigw) | 유니코드 문자열로 지정한 구성으로 변경합니다. |
| [Editor\_SetModified](editor_setmodified) | 텍스트의 수정 상태를 변경합니다. |
| [Editor\_SetMultiSel](editor_setmultisel) | 다중 선택을 사용할 수 있을 때 지정한 선택 영역의 정보를 설정합니다. |
| [Editor\_SetOutlineArray](editor_setoutlinearray) | 지정한 여러 줄의 개요 수준을 설정합니다. |
| [Editor\_SetOutlineLevel](editor_setoutlinelevel) | 지정한 논리 줄의 개요 수준을 설정합니다. |
| [Editor\_SetScrollPos](editor_setscrollpos) | 스크롤 막대 위치를 지정합니다. |
| [Editor\_SetScrollPosEx](editor_setscrollposex) | 스크롤 막대 위치를 지정합니다. |
| [Editor\_SetSelLength](editor_setsellength) | 선택 영역의 문자 길이를 변경합니다. |
| [Editor\_SetSelType](editor_setseltype) | 선택 상태의 유형을 설정합니다. |
| [Editor\_SetSelTypeEx](editor_setseltypeex) | 선택 상태의 유형을 설정합니다. |
| [Editor\_SetSelView](editor_setselview) | 선택 영역의 시작 위치와 끝 위치를 변경합니다. |
| [Editor\_SetStatusA](editor_setstatusa) | 상태 표시줄에 ANSI 메시지를 표시합니다. |
| [Editor\_SetStatusW](editor_setstatusw) | 상태 표시줄에 유니코드 메시지를 표시합니다. |
| [Editor\_ShowOutline](editor_showoutline) | 개요를 표시하거나 숨깁니다. |
| [Editor\_ShowTip](editor_showtip) | 도구 설명을 표시하거나 숨깁니다. |
| [Editor\_Sort](editor_sort) | 문서를 정렬합니다. |
| [Editor\_SplitColumn](editor_splitcolumn) | 현재 CSV 문서의 지정한 열을 분리합니다. |
| [Editor\_ToolbarClose](editor_toolbarclose) | 사용자 지정 도구 모음을 닫습니다. |
| [Editor\_ToolbarOpen](editor_toolbaropen) | 사용자 지정 도구 모음을 엽니다. |
| [Editor\_ToolbarShow](editor_toolbarshow) | 사용자 지정 도구 모음을 표시하거나 숨깁니다. |
| [Editor\_Unpivot](editor_unpivot) | CSV 데이터를 평면화하여 열을 행으로 변환합니다. |
| [Editor\_UpdateToolbar](editor_updatetoolbar) | 도구 모음의 버튼 상태를 업데이트합니다. |
| [Editor\_ViewToDev](editor_viewtodev) | 지정한 위치의 표시 좌표를 장치(클라이언트) 좌표로 변환합니다. |
| [Editor\_ViewToLogical](editor_viewtological) | 지정한 위치의 표시 좌표를 논리 좌표로 변환합니다. |

```{toctree}
:maxdepth: 1
:hidden:
editor_activatetemp
editor_addref
editor_autofill
editor_batchfindinfiles
editor_batchfindreplace
editor_batchreplaceinfiles
editor_closetemp
editor_compare
editor_convert
editor_convertcsv
editor_custombarclose
editor_custombaropen
editor_devtoview
editor_docgetconfiga
editor_docgetconfigw
editor_docgetlines
editor_docgetmodified
editor_docinfo
editor_docinfoex
editor_docsavefilea
editor_docsavefilew
editor_docsetconfiga
editor_docsetconfigw
editor_doidle
editor_editcolumn
editor_edittemp
editor_emptyundobuffer
editor_enumconfig
editor_enumhighlight
editor_execcommand
editor_execplugin
editor_extractfrequent
editor_filter
editor_finda
editor_findinfiles
editor_findinfilesa
editor_findinfilesw
editor_findregex
editor_findreplace
editor_findw
editor_free
editor_getaccelarray
editor_getactivestring
editor_getanchorpos
editor_getattr
editor_getcaretpos
editor_getcell
editor_getclip
editor_getclippos
editor_getcmdid
editor_getcolor
editor_getcolumn
editor_getconfiga
editor_getconfigw
editor_getdroppedfile
editor_getfilter
editor_getlinea
editor_getlines
editor_getlinew
editor_getmargin
editor_getmodified
editor_getmultisel
editor_getoutlinelevel
editor_getoutputstring
editor_getpagesize
editor_getredraw
editor_getref
editor_getscrollpos
editor_getselend
editor_getsellength
editor_getselstart
editor_getseltexta
editor_getseltextw
editor_getseltype
editor_getseltypeex
editor_getstatusa
editor_getstatusw
editor_gettextw
editor_getunicodename
editor_getversion
editor_getword
editor_help
editor_info
editor_inserta
editor_insertclip
editor_insertfilea
editor_insertfilew
editor_insertstringa
editor_insertstringw
editor_insertw
editor_ischarhalforfull
editor_join
editor_keyboardprop
editor_linefromchar
editor_lineindex
editor_loadconfiga
editor_loadconfigw
editor_loadfilea
editor_loadfilew
editor_logicaltoserial
editor_logicaltoview
editor_manageduplicates
editor_matchregex
editor_numbering
editor_outputdir
editor_outputprocess
editor_outputstring
editor_overwritea
editor_overwritew
editor_pivottable
editor_querystatus
editor_querystring
editor_querystringex
editor_rearrangecolumns
editor_redraw
editor_regqueryvalue
editor_regsetvalue
editor_release
editor_removeclip
editor_replacea
editor_replaceinfiles
editor_replaceinfilesa
editor_replaceinfilesw
editor_replacew
editor_rotateclip
editor_runmacro
editor_savefilea
editor_savefilew
editor_savetemp
editor_serialtological
editor_setanchorpos
editor_setcaretpos
editor_setcaretposex
editor_setcell
editor_setclippos
editor_setcolumn
editor_setconfiga
editor_setconfigw
editor_setmodified
editor_setmultisel
editor_setoutlinearray
editor_setoutlinelevel
editor_setscrollpos
editor_setscrollposex
editor_setsellength
editor_setseltype
editor_setseltypeex
editor_setselview
editor_setstatusa
editor_setstatusw
editor_showoutline
editor_showtip
editor_sort
editor_splitcolumn
editor_toolbarclose
editor_toolbaropen
editor_toolbarshow
editor_unpivot
editor_updatetoolbar
editor_viewtodev
editor_viewtological
```
