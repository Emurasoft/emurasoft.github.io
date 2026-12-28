# Document 개체

이 개체는 열려 있는 문서입니다. 활성 문서를 사용하려면 `document`라고 씁니다. 다른 문서를 사용하려면 [`Documents` 컬렉션](../documents/index)을 참조하십시오. [열려 있는 모든 문서 처리 (튜토리얼)](../tutorial/tutorial_documents)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`ActiveString`](active_string) | 활성 문자열을 검색합니다. |
| [`BookmarkCount`](bookmark_count) | 문서의 책갈피 수를 검색합니다. |
| [`CellMode`](cell_mode) | 선택 모드가 셀 선택 모드인지 여부를 나타내는 플래그를 설정하거나 검색합니다. |
| [`Config`](config) | [`Config` 개체](../config/index)를 검색합니다. |
| [`ConfigName`](document_configname) | 현재 구성 이름을 검색하거나 설정합니다. |
| [`Csv`](csv) | [`Csv` 개체](../csv/index)를 검색합니다. |
| [`Encoding`](document_encoding) | 열린 파일의 현재 인코딩을 검색하거나 설정합니다. |
| [`FastView`](fast_view) | 문서가 빠른 보기 모드인지 여부를 검색하거나 설정합니다. |
| [`filters`](filters) | [`Filters` 컬렉션](../filters/index)을 검색하거나 설정합니다. |
| [`FontCategory`](document_fontcategory) | 현재 글꼴 범주를 검색하거나 설정합니다. |
| [`FullName`](document_fullname) | 문서의 전체 경로와 파일 이름을 검색합니다. |
| [`HeadingLines`](heading_lines) | 제목(스크롤되지 않는 영역)의 줄 수를 검색하거나 설정합니다. |
| [`HideQuotes`](hide_quotes) | CSV 셀 선택 모드에서 임시로 따옴표 숨기기 모드가 사용되는지 여부를 나타내는 플래그를 설정하거나 검색합니다. |
| [`HighlightFind`](document_hightlightfind) | 검색된 문자열을 강조 표시할지 여부를 결정합니다. |
| [`HighlightTag`](document_hightlighttag) | 태그를 강조 표시할지 여부를 결정합니다. |
| [`MemorySize`](memory_size) | 문서의 큰 메모리 청크의 최대 크기를 2의 거듭제곱 지수로 검색하거나 설정합니다. |
| [`Name`](document_name) | 경로를 제외한 문서의 파일 이름을 검색하거나 문서의 파일 이름을 변경합니다. 문서가 제목 없음이면 파일을 저장하지 않고 문서 제목을 변경합니다. |
| [`NarrowingBottom`](narrowing_bottom) | 좁히기(편집 가능 영역)의 아래쪽 위치(y축)를 검색하거나 설정합니다. |
| [`NarrowingTop`](narrowing_top) | 좁히기(편집 가능 영역)의 위쪽 위치(y축)를 검색하거나 설정합니다. |
| [`NewlineCode`](newline_code) | 문서의 현재 개행 문자 코드를 검색합니다. |
| [`Path`](document_path) | 현재 문서의 경로만 검색합니다. |
| [`ReadOnly`](document_readonly) | 문서가 읽기 전용인지 여부를 검색하거나 설정합니다. |
| [`Saved`](document_saved) | 마지막으로 저장하거나 연 이후 문서가 수정되었는지 여부를 나타내는 플래그를 검색하거나 설정합니다. |
| [`selection`](document_selection) | [`Selection` 개체](../selection/index)를 검색합니다. |
| [`Text`](text) | 문서 텍스트를 검색합니다. |
| [`TextLength`](text_length) | 문서 텍스트의 길이를 검색합니다. |
| [`Title`](title) | 문서의 제목을 검색하거나 설정합니다. |
| [`UnicodeSignature`](document_unicodesignature) | EmEditor가 다음에 문서를 저장할 때 유니코드 서명(BOM)을 추가해야 하는지 여부를 나타내는 플래그를 검색하거나 설정합니다. |
| [`Untitled`](untitled) | 문서가 제목 없음인지 여부를 나타내는 플래그를 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Activate`](document_activate) | 문서를 활성화합니다. |
| [`AutoFill`](autofill) | CSV 문서에서 자동 채우기 또는 빠른 채우기 작업을 수행합니다. |
| [`Close`](document_close) | 문서를 닫습니다. |
| [`CombineColumns`](combinecolumns) | CSV 모드에서 지정한 열을 결합합니다. |
| [`CombineLines`](combine_lines) | CSV 문서에서 세로로 인접한 중복 셀을 결합합니다. |
| [`ConvertCsv`](convert_csv) | CSV 형식을 변환합니다. |
| [`CopyFullName`](document_copyfullname) | 문서의 전체 경로와 파일 이름을 클립보드에 복사합니다. |
| [`CopyPath`](document_copypath) | 문서의 경로만 클립보드에 복사합니다. |
| [`DeleteColumn`](delete_column) | CSV 모드에서 지정한 열을 삭제합니다. |
| [`DeleteDuplicates`](delete_duplicates) | 중복된 줄을 삭제하거나 중복된 줄에 책갈피를 설정합니다. |
| [`ExtractColumns`](extract_columns) | CSV 문서의 지정한 열을 추출하여 새 문서를 만듭니다. |
| [`Filter`](filter) | 지정한 문자열과 설정으로 문서를 필터링합니다. |
| [`GetCell`](getcell) | CSV 모드에서 지정한 셀의 텍스트를 검색합니다. |
| [`GetColumn`](getcolumn) | CSV 모드에서 텍스트의 열을 검색합니다. |
| [`GetColumns`](getcolumns) | CSV 모드에서 열의 수를 검색합니다. |
| [`GetLine`](getline) | 지정한 줄의 텍스트를 검색합니다. |
| [`GetLines`](getlines) | 문서의 줄 수를 검색합니다. |
| [`InsertColumn`](insertcolumn) | CSV 모드에서 텍스트의 열을 삽입합니다. |
| [`LogicalToSerial`](logicaltoserial) | 지정한 위치의 논리 좌표를 1부터 시작하는 일련 위치로 변환합니다. |
| [`LogicalToView`](logicaltoview) | 지정한 위치의 논리 좌표를 표시 좌표로 변환하고 그 위치를 [`Point` 개체](../point/index)로 검색합니다. |
| [`MoveColumn`](movecolumn) | CSV 모드에서 지정한 열을 이동하거나 복사합니다. |
| [`Numbering`](numbering) | 커서 위치 또는 세로 선택 영역에 번호를 삽입합니다. |
| [`PivotTable`](pivot_table) | CSV 문서에서 피벗 테이블을 만듭니다. |
| [`RearrangeColumns`](rearrange_columns) | CSV 열을 재배열합니다. |
| [`Redo`](document_redo) | [**실행 취소** 명령](../../cmd/edit/edit_undo)으로 실행 취소한 마지막 동작을 다시 실행합니다. |
| [`Save`](document_save) | 문서를 저장합니다. |
| [`SerialToLogical`](serialtological) | 일련 위치를 논리 좌표로 변환하고 그 위치를 [`Point` 개체](../point/index)로 검색합니다. |
| [`SetCell`](setcell) | CSV 모드에서 지정한 셀의 텍스트를 설정합니다. |
| [`SetColumn`](setcolumn) | CSV 모드에서 텍스트의 열을 설정합니다. |
| [`Sort`](sort) | 문서를 정렬합니다. |
| [`SplitColumn`](split_column) | CSV 모드에서 지정한 구분 기호로 열을 분할하여 오른쪽 열이나 아래 줄에 넣습니다. |
| [`Undo`](document_undo) | 마지막 동작을 실행 취소합니다. |
| [`Unpivot`](unpivot) | CSV 데이터를 평면화하여 열을 행으로 변환합니다. |
| [`ValidateCsv`](validatecsv) | CSV 문서의 유효성을 검사하여 오류를 출력하고, 필요에 따라 구분 기호 위치를 조정합니다. |
| [`ViewToLogical`](viewtological) | 지정한 위치의 표시 좌표를 논리 좌표로 변환하고 그 위치를 [`Point` 개체](../point/index)로 검색합니다. |
| [`write`](document_write) | 현재 커서 위치에 문자열을 삽입하거나 덮어씁니다. |
| [`writeln`](document_writeln) | 현재 커서 위치에 문자열과 개행 문자를 삽입하거나 덮어씁니다. |

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
active_string
autofill
bookmark_count
cell_mode
combine_lines
combinecolumns
config
convert_csv
csv
delete_column
delete_duplicates
document_activate
document_close
document_configname
document_copyfullname
document_copypath
document_encoding
document_fontcategory
document_fullname
document_hightlightfind
document_hightlighttag
document_name
document_path
document_readonly
document_redo
document_save
document_saved
document_selection
document_undo
document_unicodesignature
document_write
document_writeln
extract_columns
fast_view
filter
filters
getcell
getcolumn
getcolumns
getline
getlines
heading_lines
hide_quotes
insertcolumn
logicaltoserial
logicaltoview
memory_size
movecolumn
narrowing_bottom
narrowing_top
newline_code
numbering
pivot_table
rearrange_columns
serialtological
setcell
setcolumn
sort
split_column
text
text_length
title
unpivot
untitled
validatecsv
viewtological
```
