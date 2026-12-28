# Selection 개체

이 개체는 문서의 선택 영역 또는 커서입니다. 텍스트를 변경, 이동, 찾기 및 바꾸기 할 수 있습니다. 사용하려면 `document.selection`이라고 씁니다. [여러 선택 영역 사용 (튜토리얼)](../tutorial/tutorial_selections)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Average`](average) | 선택 영역에 포함된 숫자의 평균을 검색합니다. |
| [`Count`](selection_count) | 현재 문서의 선택 영역 수를 검색합니다. |
| [`IsActiveEndGreater`](selection_isactiveendgreater) | 활성 지점이 아래쪽 지점과 같은지 여부를 나타냅니다. |
| [`IsEmpty`](selection_isempty) | 활성 지점이 기준 지점과 같은지 여부를 나타냅니다. |
| [`Mode`](selection_mode) | 선택 모드를 나타내는 플래그를 설정하거나 검색합니다. |
| [`OverwriteMode`](selection_overwritemode) | 덮어쓰기 모드 또는 삽입 모드를 나타내는 플래그를 설정하거나 검색합니다. |
| [`Sum`](sum) | 선택 영역에 포함된 숫자의 합계를 검색합니다. |
| [`Text`](selection_text) | 선택한 텍스트를 검색하거나 커서 위치에 문자열을 삽입합니다. |
| [`TextLength`](text_length) | 선택한 텍스트의 길이를 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`BatchFind`](batch_find) | 여러 문자열을 검색합니다. |
| [`BatchReplace`](batch_replace) | 여러 문자열을 바꿉니다. |
| [`ChangeCase`](selection_changecase) | 선택한 텍스트의 대/소문자를 변경합니다. |
| [`ChangeWidth`](selection_changewidth) | 선택한 텍스트의 너비를 변경합니다. |
| [`CharLeft`](selection_charleft) | 커서를 지정한 문자 수만큼 왼쪽으로 이동합니다. |
| [`CharRight`](selection_charright) | 커서를 지정한 문자 수만큼 오른쪽으로 이동합니다. |
| [`ClearBookmark`](selection_clearbookmark) | 현재 줄의 책갈피를 지웁니다. |
| [`Collapse`](selection_collapse) | 선택 영역을 활성 지점으로 축소합니다. |
| [`Copy`](selection_copy) | 선택 영역을 클립보드에 복사합니다. |
| [`CopyLink`](selection_copylink) | 커서 위치의 하이퍼링크를 클립보드에 복사합니다. |
| [`Cut`](selection_cut) | 선택한 텍스트를 클립보드로 이동합니다. |
| [`Delete`](selection_delete) | 선택 영역의 내용을 삭제합니다. |
| [`DeleteLeft`](selection_deleteleft) | 선택 영역의 내용 또는 커서 왼쪽의 지정한 수의 문자를 삭제합니다. |
| [`DestructiveInsert`](selection_destructiveinsert) | 기존 텍스트를 덮어쓰면서 텍스트를 삽입합니다. |
| [`DuplicateLine`](selection_duplicateline) | 현재 줄을 복제합니다. |
| [`EndOfDocument`](selection_endofdocument) | 커서를 문서의 끝으로 이동합니다. |
| [`EndOfLine`](selection_endofline) | 커서를 현재 줄의 끝으로 이동합니다. |
| [`ExtractFrequent`](extract_frequent) | 자주 사용되는 문자열을 새 문서로 추출합니다. |
| [`Find`](selection_find) | 지정한 문자열을 검색합니다. |
| [`FindRepeat`](selection_findrepeat) | 같은 문자열에 대한 이전 검색을 반복합니다. |
| [`Format`](selection_format) | 선택 영역에서 개행 문자를 삽입하거나 삭제합니다. |
| [`GetActivePointX`](selection_getactivepointx) | 커서 위치의 열 번호를 반환합니다. |
| [`GetActivePointY`](selection_getactivepointy) | 커서 위치의 줄 번호를 반환합니다. |
| [`GetAnchorPointX`](selection_getanchorpointx) | 선택 영역의 기준 지점의 열 번호를 반환합니다. |
| [`GetAnchorPointY`](selection_getanchorpointy) | 선택 영역의 기준 지점의 줄 번호를 반환합니다. |
| [`GetBottomPointX`](selection_getbottompointx) | 선택 영역의 아래쪽 끝의 열 번호를 반환합니다. |
| [`GetBottomPointY`](selection_getbottompointy) | 선택 영역의 아래쪽 끝의 줄 번호를 반환합니다. |
| [`GetTopPointX`](selection_gettoppointx) | 선택 영역의 위쪽 끝의 열 번호를 반환합니다. |
| [`GetTopPointY`](selection_gettoppointy) | 선택 영역의 위쪽 끝의 줄 번호를 반환합니다. |
| [`GoToBrace`](selection_gotobrace) | 커서를 대응하는 괄호로 이동합니다. |
| [`Indent`](selection_indent) | 선택한 줄을 지정한 들여쓰기 수준만큼 들여씁니다. |
| [`InsertDate`](selection_insertdate) | 현재 시간과 날짜를 삽입합니다. |
| [`InsertFromFile`](selection_insertfromfile) | 지정한 파일의 내용을 커서 위치에 삽입합니다. |
| [`LineDown`](selection_linedown) | 커서를 지정한 줄 수만큼 아래로 이동합니다. |
| [`LineOpen`](selection_lineopen) | 두 줄 사이에 빈 줄을 삽입합니다. |
| [`LineUp`](selection_lineup) | 커서를 지정한 줄 수만큼 위로 이동합니다. |
| [`NewLine`](selection_newline) | 커서 위치에 지정한 수의 개행 문자를 삽입합니다. |
| [`NextBookmark`](selection_nextbookmark) | 문서에서 다음 책갈피로 이동합니다. |
| [`OpenLink`](selection_openlink) | 커서 위치의 하이퍼링크를 엽니다. |
| [`PageDown`](selection_pagedown) | 문서에서 커서를 지정한 페이지 수만큼 아래로 이동합니다. |
| [`PageUp`](selection_pageup) | 문서에서 커서를 지정한 페이지 수만큼 위로 이동합니다. |
| [`Paste`](selection_paste) | 커서 위치에 클립보드의 내용을 삽입합니다. |
| [`PreviousBookmark`](selection_previousbookmark) | 문서에서 이전 책갈피로 이동합니다. |
| [`Replace`](selection_replace) | 문서에서 문자열을 바꿉니다. |
| [`SelectAll`](selection_selectall) | 문서 전체를 선택합니다. |
| [`SelectColumn`](select_column) | CSV 모드에서 지정한 열을 선택합니다. |
| [`SelectLine`](selection_selectline) | 커서 위치의 줄을 선택합니다. |
| [`SelectWord`](selection_selectword) | 커서 위치의 단어 전체를 선택합니다. |
| [`SetActivePoint`](selection_setactivepoint) | 커서 위치를 이동하고 필요에 따라 선택 영역을 확장합니다. |
| [`SetAnchorPoint`](selection_setanchorpoint) | 선택 영역의 기준 지점을 설정합니다. |
| [`SetBookmark`](selection_setbookmark) | 커서 위치에 책갈피를 설정합니다. |
| [`Sort`](sort) | 선택 영역에서 분할된 문자열을 정렬하거나 중복을 제거합니다. |
| [`StartOfDocument`](selection_startofdocument) | 커서를 문서의 처음으로 이동합니다. |
| [`StartOfLine`](selection_startofline) | 커서를 줄의 처음으로 이동합니다. |
| [`Tabify`](selection_tabify) | 선택 영역에서 공백을 탭으로 변환합니다. |
| [`TagJump`](selection_tagjump) | 커서 위치의 태그로 이동합니다. |
| [`UnIndent`](selection_unindent) | 선택한 텍스트에서 지정한 들여쓰기 수준만큼 들여쓰기를 제거합니다. |
| [`Untabify`](selection_untabify) | 선택 영역에서 탭을 공백으로 변환합니다. |
| [`WordLeft`](selection_wordleft) | 커서를 지정한 단어 수만큼 왼쪽으로 이동합니다. |
| [`WordRight`](selection_wordright) | 커서를 지정한 단어 수만큼 오른쪽으로 이동합니다. |

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
average
batch_find
batch_replace
extract_frequent
select_column
selection_changecase
selection_changewidth
selection_charleft
selection_charright
selection_clearbookmark
selection_collapse
selection_copy
selection_copylink
selection_count
selection_cut
selection_delete
selection_deleteleft
selection_destructiveinsert
selection_duplicateline
selection_endofdocument
selection_endofline
selection_find
selection_findrepeat
selection_format
selection_getactivepointx
selection_getactivepointy
selection_getanchorpointx
selection_getanchorpointy
selection_getbottompointx
selection_getbottompointy
selection_gettoppointx
selection_gettoppointy
selection_gotobrace
selection_indent
selection_insertdate
selection_insertfromfile
selection_isactiveendgreater
selection_isempty
selection_linedown
selection_lineopen
selection_lineup
selection_mode
selection_newline
selection_nextbookmark
selection_openlink
selection_overwritemode
selection_pagedown
selection_pageup
selection_paste
selection_previousbookmark
selection_replace
selection_selectall
selection_selectline
selection_selectword
selection_setactivepoint
selection_setanchorpoint
selection_setbookmark
selection_startofdocument
selection_startofline
selection_tabify
selection_tagjump
selection_text
selection_unindent
selection_untabify
selection_wordleft
selection_wordright
sort
sum
text_length
```
