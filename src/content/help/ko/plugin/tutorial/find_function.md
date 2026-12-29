# 작업에 맞는 함수 찾기

이 페이지에서는 플러그 인 참조의 함수를 작업별로 보여 줍니다. {{win}}

## 텍스트

| 작업 | 함수 |
| --- | --- |
| 커서 위치에 텍스트 삽입 | [`Editor_InsertW`](../macro/editor_insertw), [`Editor_InsertStringW`](../macro/editor_insertstringw) |
| 선택한 텍스트 읽기 | [`Editor_GetSelTextW`](../macro/editor_getseltextw) |
| 전체 텍스트 읽기 | [`Editor_GetTextW`](../macro/editor_gettextw) |
| 한 줄 읽기 | [`Editor_GetLineW`](../macro/editor_getlinew) |
| 커서 위치의 단어 읽기 | [`Editor_GetWord`](../macro/editor_getword) |
| 줄 수 세기 | [`Editor_GetLines`](../macro/editor_getlines) |
| 대/소문자 변경 또는 문자 변환 | [`Editor_Convert`](../macro/editor_convert) |
| 번호 삽입 | [`Editor_Numbering`](../macro/editor_numbering) |
| 줄 정렬 | [`Editor_Sort`](../macro/editor_sort) |
| 중복 줄 삭제 또는 중복 줄에 책갈피 설정 | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| 클립보드 기록의 텍스트 읽기 또는 추가 | [`Editor_GetClip`](../macro/editor_getclip), [`Editor_InsertClip`](../macro/editor_insertclip) |

## 커서와 선택 영역

| 작업 | 함수 |
| --- | --- |
| 커서 위치 읽기 또는 커서 이동 | [`Editor_GetCaretPos`](../macro/editor_getcaretpos), [`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| 선택 영역의 시작과 끝 읽기 | [`Editor_GetSelStart`](../macro/editor_getselstart), [`Editor_GetSelEnd`](../macro/editor_getselend) |
| 텍스트의 일부 선택 | [`Editor_SetSelView`](../macro/editor_setselview), [`Editor_SetSelLength`](../macro/editor_setsellength) |
| 여러 선택 영역 읽기 | [`Editor_GetMultiSel`](../macro/editor_getmultisel) |
| 스크롤 | [`Editor_SetScrollPosEx`](../macro/editor_setscrollposex) |
| 위치 변환 | [`Editor_LogicalToView`](../macro/editor_logicaltoview), [`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) |

## 검색

| 작업 | 함수 |
| --- | --- |
| 다음 일치 항목 찾기 | [`Editor_FindW`](../macro/editor_findw) |
| 바꾸기 또는 일치 개수 세기 | [`Editor_FindReplace`](../macro/editor_findreplace) |
| 여러 문자열을 한 번에 바꾸기 | [`Editor_BatchFindReplace`](../macro/editor_batchfindreplace) |
| 여러 파일에서 찾기 또는 바꾸기 | [`Editor_FindInFiles`](../macro/editor_findinfiles), [`Editor_ReplaceInFiles`](../macro/editor_replaceinfiles) |
| 정규식으로 문자열 검사 | [`Editor_MatchRegex`](../macro/editor_matchregex), [`Editor_FindRegex`](../macro/editor_findregex) |
| 일부 줄만 표시 | [`Editor_Filter`](../macro/editor_filter) |

## CSV

| 작업 | 함수 |
| --- | --- |
| 셀 읽기 또는 쓰기 | [`Editor_GetCell`](../macro/editor_getcell), [`Editor_SetCell`](../macro/editor_setcell) |
| 열 읽기 또는 쓰기 | [`Editor_GetColumn`](../macro/editor_getcolumn), [`Editor_SetColumn`](../macro/editor_setcolumn) |
| 열 이동, 삭제 또는 결합 | [`Editor_EditColumn`](../macro/editor_editcolumn), [`Editor_RearrangeColumns`](../macro/editor_rearrangecolumns) |
| 열 분리 | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 두 문서 조인 | [`Editor_Join`](../macro/editor_join) |
| 피벗 테이블 만들기 | [`Editor_PivotTable`](../macro/editor_pivottable), [`Editor_Unpivot`](../macro/editor_unpivot) |
| CSV 형식 변경 | [`Editor_ConvertCsv`](../macro/editor_convertcsv) |

## 문서와 설정

| 작업 | 함수 |
| --- | --- |
| 파일 열기 또는 저장 | [`Editor_LoadFileW`](../macro/editor_loadfilew), [`Editor_SaveFileW`](../macro/editor_savefilew) |
| 경로, 인코딩 및 다른 정보 읽기 | [`Editor_Info`](../macro/editor_info), [`Editor_DocInfoEx`](../macro/editor_docinfoex) |
| 두 문서 비교 | [`Editor_Compare`](../macro/editor_compare) |
| 구성 읽기 또는 변경 | [`Editor_GetConfigW`](../macro/editor_getconfigw), [`Editor_SetConfigW`](../macro/editor_setconfigw) |
| 구성의 속성을 읽거나 변경 | [`CCustomizeInfo`](../structure/customize_info) |
| 플러그 인의 설정 저장 | [`Editor_RegSetValue`](../macro/editor_regsetvalue) 또는 [프레임워크](../framework/index) |
| 파일이 아닌 텍스트 편집 | [`Editor_EditTemp`](../macro/editor_edittemp) |

## 창과 메시지

| 작업 | 함수 |
| --- | --- |
| 상태 표시줄에 텍스트 표시 | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| 출력 모음에 쓰기 | [`Editor_OutputString`](../macro/editor_outputstring) |
| 프로그램을 실행하고 출력 표시 | [`Editor_OutputProcess`](../macro/editor_outputprocess) |
| 도구 설명 표시 | [`Editor_ShowTip`](../macro/editor_showtip) |
| 사용자 지정 모음 열기 | [`Editor_CustomBarOpen`](../macro/editor_custombaropen) |
| 도구 모음 열기 | [`Editor_ToolbarOpen`](../macro/editor_toolbaropen) |
| 명령, 매크로 또는 다른 플러그 인 실행 | [`Editor_ExecCommand`](../macro/editor_execcommand), [`Editor_RunMacro`](../macro/editor_runmacro), [`Editor_ExecPlugin`](../macro/editor_execplugin) |

## 참조

- [인라인 함수](../macro/index)
- [메시지](../message/index)
- [매크로에서 플러그 인으로 (튜토리얼)](from_macro)
- [선택 영역 다루기 (튜토리얼)](selections)
- [표 정렬 및 필터링 (튜토리얼)](table)
