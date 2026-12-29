# 작업에 맞는 메서드 찾기 (튜토리얼)

다음 표에서는 자주 하는 작업에 어떤 메서드나 속성을 사용하는지 보여 줍니다.

## 텍스트

| 작업 | 사용할 기능 |
| --- | --- |
| 선택한 텍스트 읽기 또는 바꾸기 | [`document.selection.Text`](../selection/selection_text) |
| 전체 텍스트 읽기 | [`document.Text`](../document/text) |
| 한 줄 읽기 | [`document.GetLine`](../document/getline) |
| 줄 수 세기 | [`document.GetLines`](../document/getlines) |
| 커서 위치에 텍스트 삽입 | [`document.write`](../document/document_write) 또는 [`document.writeln`](../document/document_writeln) |
| 커서의 위치 읽기 | [`GetActivePointX`](../selection/selection_getactivepointx) 및 [`GetActivePointY`](../selection/selection_getactivepointy) |
| 커서 이동 또는 텍스트 선택 | [`SetActivePoint`](../selection/selection_setactivepoint) |
| 텍스트 찾기 또는 바꾸기 | [`Find`](../selection/selection_find) 및 [`Replace`](../selection/selection_replace) |
| 여러 단어를 한 번에 찾기 또는 바꾸기 | [`BatchFind`](../selection/batch_find) 및 [`BatchReplace`](../selection/batch_replace) |
| 정규식으로 문자열 테스트 | [`editor.regex`](../editor/regex) |
| 줄 정렬 또는 중복된 줄 삭제 | [`document.Sort`](../document/sort) 및 [`document.DeleteDuplicates`](../document/delete_duplicates) |
| 일부 줄만 표시 | [`document.Filter`](../document/filter) 또는 [`document.filters`](../document/filters) |
| 줄 번호나 다른 번호 추가 | [`document.Numbering`](../document/numbering) |

## CSV

| 작업 | 사용할 기능 |
| --- | --- |
| 열 수 확인(CSV 모드가 아니면 0) | [`document.GetColumns`](../document/getcolumns) |
| 셀 읽기 또는 변경 | [`GetCell`](../document/getcell) 및 [`SetCell`](../document/setcell) |
| 열 읽기 또는 변경 | [`GetColumn`](../document/getcolumn) 및 [`SetColumn`](../document/setcolumn) |
| 열 추가, 이동 또는 삭제 | [`InsertColumn`](../document/insertcolumn), [`MoveColumn`](../document/movecolumn) 및 [`DeleteColumn`](../document/delete_column) |
| 두 CSV 문서 조인 | [`editor.Join`](../editor/join) |
| 피벗 테이블 만들기 | [`document.PivotTable`](../document/pivot_table) |

## 문서와 파일

| 작업 | 사용할 기능 |
| --- | --- |
| 파일 열기 또는 새 문서 만들기 | [`editor.OpenFile`](../editor/editor_openfile) 및 [`editor.NewFile`](../editor/editor_newfile) |
| 문서 저장 | [`document.Save`](../document/document_save) |
| 문서의 이름 또는 경로 읽기 | [`document.Name`](../document/document_name) 및 [`document.FullName`](../document/document_fullname) |
| 열려 있는 모든 문서 처리 | [`editor.Documents`](../editor/editor_documents) |
| 두 문서 비교 | [`editor.Compare`](../editor/compare) |
| 여러 파일에서 텍스트 찾기 또는 바꾸기 | [`editor.FindInFiles`](../editor/editor_findinfiles) 및 [`editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| 사용자가 파일을 선택하게 하기 | [`editor.FileDialog`](../editor/filedialog) |

## 기타

| 작업 | 사용할 기능 |
| --- | --- |
| 메시지 또는 질문 표시 | [`alert`](../window/window_alert), [`confirm`](../window/window_confirm) 및 [`prompt`](../window/window_prompt) |
| 상태 표시줄에 결과 표시 | [`status`](../window/window_status) |
| 메뉴 표시 | [`CreatePopupMenu`](../window/createpopupmenu) |
| EmEditor의 명령 실행 | [`editor.ExecuteCommandByID`](../editor/editor_executecommandbyid) |
| 다른 프로그램 실행 | [`shell.Run`](../shell/run) |
| 설정 읽기 또는 변경 | [`document.Config`](../document/config) |

## 메서드를 찾을 수 없으면

직접 작업을 하면서 [매크로를 기록](tutorial_record)한 다음 매크로의 내용을 확인합니다. 작업이 명령이면 [명령 참조](../../cmd/index)에 있는 해당 명령의 페이지에서 ID를 확인할 수 있습니다. [EmEditor 명령 실행 (튜토리얼)](tutorial_command)을 참조하십시오.
