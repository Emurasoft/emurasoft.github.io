# Csv 개체

이 개체에는 CSV 형식의 설정이 들어 있습니다. 현재 문서의 형식을 가져오려면 `document.Csv`를 사용합니다. 다른 형식을 가져오려면 [`CsvList` 컬렉션](../csv_list/index)을 사용합니다. [CSV 다루기 (튜토리얼)](../tutorial/tutorial_csv)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **따옴표 안의 구분 기호 허용** 체크 박스에 해당합니다. |
| [`AllowNL`](allow_nl) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **따옴표 안의 개행 문자 허용** 체크 박스에 해당합니다. |
| [`Delimiter`](delimiter) | 현재 Csv 개체의 구분 기호를 검색하거나 설정합니다. |
| [`EnableTitle`](enable_title) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **도구 모음 단추 제목** 체크 박스에 해당합니다. |
| [`Escape`](escape) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **이스케이프 문자 사용** 체크 박스에 해당합니다. |
| [`FirstDetectLine`](first_detect_line) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **감지할 첫 번째 줄** 텍스트 상자에 해당합니다. |
| [`Heading`](heading) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **열 머리글** 텍스트 상자에 해당합니다. |
| [`LinesCell`](lines_cell) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **셀 내의 최대 개행 수** 텍스트 상자에 해당합니다. |
| [`MaxDetectLines`](max_detect_lines) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **감지할 최대 줄 수** 텍스트 상자에 해당합니다. |
| [`MinDetectDelimiter`](min_detect_delimiter) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **감지할 최소 구분 기호 수** 텍스트 상자에 해당합니다. |
| [`Name`](name) | 현재 Csv 개체의 이름을 검색하거나 설정합니다. |
| [`QuotationMark`](quotation_mark) | 현재 Csv 개체의 따옴표를 검색하거나 설정합니다. |
| [`RowHeading`](row_heading) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **행 머리글** 텍스트 상자에 해당합니다. |
| [`Title`](title) | 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **도구 모음 단추 제목** 텍스트 상자에 해당합니다. |

## 참고

`Csv` 개체의 속성에 대한 변경 내용은 해당 컬렉션을 Editor 개체의 [`CsvList` 속성](../editor/csv_list)에 할당할 때만 저장됩니다(예: `editor.CsvList = csvs;`).

## 예시

### \[JavaScript\]

다음 예시는 현재 문서의 CSV 형식 설정을 표시합니다.

```javascript
mycsv = document.Csv;
alert( mycsv.Name + "\r\n" + mycsv.Delimiter + "\r\n" + mycsv.Heading );
```

## 버전

EmEditor Professional 버전 15.2 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
allow_delimiter
allow_nl
delimiter
enable_title
escape
first_detect_line
heading
lines_cell
max_detect_lines
min_detect_delimiter
name
quotation_mark
row_heading
title
```
