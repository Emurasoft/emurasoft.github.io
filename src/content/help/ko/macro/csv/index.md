# Csv 개체

이 개체에는 CSV 형식의 설정이 들어 있습니다. 현재 문서의 형식을 가져오려면 `document.Csv`를 사용합니다. 다른 형식을 가져오려면 [`CsvList` 컬렉션](../csv_list/index)을 사용합니다. [CSV 다루기 (튜토리얼)](../tutorial/tutorial_csv)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | 따옴표로 묶인 셀에 구분 기호를 허용할지 여부를 지정합니다. |
| [`AllowNL`](allow_nl) | 따옴표로 묶인 셀에 개행 문자를 허용할지 여부를 지정합니다. |
| [`Delimiter`](delimiter) | 현재 Csv 개체의 구분 기호를 검색하거나 설정합니다. |
| [`EnableTitle`](enable_title) | 형식의 도구 모음 버튼에 [`Title`](title) 속성의 텍스트를 표시할지 여부를 지정합니다. |
| [`Escape`](escape) | 구분 기호 앞에 백슬래시가 있으면 구분 기호를 일반 문자로 취급할지 여부를 지정합니다. |
| [`FirstDetectLine`](first_detect_line) | 파일이 이 형식인지 확인할 때 EmEditor가 검사하는 첫 번째 줄을 지정합니다. |
| [`Heading`](heading) | 맨 위의 몇 줄이 열 머리글인지 지정합니다. |
| [`LinesCell`](lines_cell) | 셀 하나에 허용되는 개행 문자의 최대 개수를 지정합니다. [`AllowNL`](allow_nl) 속성이 true일 때만 사용됩니다. |
| [`MaxDetectLines`](max_detect_lines) | 파일이 이 형식인지 확인할 때 EmEditor가 검사하는 줄 수를 지정합니다. |
| [`MinDetectDelimiter`](min_detect_delimiter) | EmEditor가 이 형식을 감지하는 데 필요한 각 줄의 최소 구분 기호 수를 지정합니다. |
| [`Name`](name) | 현재 Csv 개체의 이름을 검색하거나 설정합니다. |
| [`QuotationMark`](quotation_mark) | 현재 Csv 개체의 따옴표를 검색하거나 설정합니다. |
| [`RowHeading`](row_heading) | 왼쪽의 몇 열이 행 머리글인지 지정합니다. |
| [`Title`](title) | 형식의 도구 모음 버튼에 표시할 텍스트를 지정합니다. |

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
