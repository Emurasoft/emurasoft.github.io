# Item 속성 (DisplayList 컬렉션)

지정된 인덱스의 [DisplayItem 개체](../display_item/index)를 검색합니다.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다.

개체가 색 목록인 경우 다음 값 중 하나여야 합니다.

|  |  |
| --- | --- |
| eeColorNormal | 일반 |
| eeColorSelection | 선택 |
| eeColorCurrentLine | 현재 줄 |
| eeColorQuote | 인용줄 |
| eeColorURL | URL |
| eeColorMailTo | 메일 주소 |
| eeColorTag | 파일에서 찾기 하이퍼링크를 포함한 태그 |
| eeColorSingleQuotes | 작은따옴표로 묶인 문자열 '...' |
| eeColorDoubleQuotes | 큰따옴표로 묶인 문자열 "..." |
| eeColorComment | 주석 |
| eeColorScript | 스크립트 |
| eeColorBraces | 일치 괄호/대괄호 |
| eeColorInsideTag | HTML/XML 태그 |
| eeColorHighlight1 | 강조 표시 (1) |
| eeColorHighlight2 | 강조 표시 (2) |
| eeColorHighlight3 | 강조 표시 (3) |
| eeColorHighlight4 | 강조 표시 (4) |
| eeColorHighlight5 | 강조 표시 (5) |
| eeColorHighlight6 | 강조 표시 (6) |
| eeColorHighlight7 | 강조 표시 (7) |
| eeColorHighlight8 | 강조 표시 (8) |
| eeColorHighlight9 | 강조 표시 (9) |
| eeColorHighlight10 | 강조 표시 (10) |
| eeColorReturn | 개행 문자, 탭, EOF |
| eeColorCursorLine | 가로/세로 줄 |
| eeColorPageBreak | 페이지 분리 표시/좁히기 |
| eeColorLineNumbers | 줄 번호 (자릿수) |
| eeColorRuler | 눈금자/열 머리글 (자릿수) |
| eeColorOutside | 영역 이외 |
| eeColorCompareChange | 비교 - 변경된 줄 |
| eeColorCompareChar | 비교 - 변경된 문자 |
| eeColorCompareAdded | 비교 - 추가됨 |
| eeColorCompareDeleted | 비교 - 삭제됨 |
| eeColorCompareBlank | 비교 - 공백 |
| eeColorSpell | 틀린 맞춤법 |
| eeColorUnicode | 유니코드 문자 |
| eeColorVerticalSel | 세로 선택 영역 프레임 |
| eeColorHexSel | 16진수 보기 선택 영역 프레임 |
| eeColorIndentGuides | 들여쓰기 가이드 |
| eeColorHorzGrid | 가로 눈금 |
| eeColorOutline | 윤곽 |
| eeColorLineNumberLines | 줄 번호 (줄) |
| eeColorRulerLines | 눈금자/열 머리글 (줄) |
| eeColorVerticalSeparator | 수직 구분 |
| eeColorHtmlCharRef | HTML 문자 참조 |
| eeColorUcn | 유니버설 문자 이름/퍼센트 인코딩 |
| eeColorAutoMarker | 자동 마커 |
| eeColorMarker1 | 마커 (1) |
| eeColorMarker2 | 마커 (2) |
| eeColorMarker3 | 마커 (3) |
| eeColorMarker4 | 마커 (4) |
| eeColorMarker5 | 마커 (5) |
| eeColorMarker6 | 마커 (6) |
| eeColorMarker7 | 마커 (7) |
| eeColorMarker8 | 마커 (8) |
| eeColorMarker9 | 마커 (9) |
| eeColorMarker10 | 마커 (10) |
| eeColorMatchingTag | 대응태그 |
| eeColorBookmark | 책갈피된 줄 |
| eeColorUserDefinedGuides | 사용자 지정 가이드 |
| eeColorIndicatorModified | 수직 표시기 - 변경된 줄 |
| eeColorIndicatorSaved | 수직 표시기 - 저장된 줄 |
| eeColorIndicatorBookmark | 수직 표시기 - 책갈피 |
| eeColorMarkerModified | 스크롤 바 마커 - 변경된 줄 |
| eeColorMarkerSaved | 스크롤 바 마커 - 저장된 줄 |
| eeColorMarkerBookmark | 스크롤 바 마커 - 책갈피 |
| eeColorMarkerFound | 스크롤 바 마커 - 찾음 |
| eeColorMarkerCursor | 스크롤 바 마커 - 커서 위치 |
| eeColorMarkerCompareChange | 스크롤 바 마커 - 비교 변경됨 |
| eeColorMarkerCompareAdded | 스크롤 바 마커 - 비교 추가됨 |
| eeColorMarkerCompareDeleted | 스크롤 바 마커 - 비교 삭제됨 |
| eeColorHeadings | 제목 |
| eeColorSearchSel | 검색 범위 |
| eeColorFilter | 필터 |
| eeColorLinkUrlVisited | URL (방문함) |
| eeColorLinkIdVisited | 메일 주소 (방문함) |
| eeColorLinkTagVisited | 파일에서 찾기 하이퍼링크 (방문함) |
| eeColorCellText | CSV 셀 선택된 텍스트 |
| eeColorCellBorder | CSV 셀 선택 프레임 |
| eeColorFilterSeparator | 필터 분리기 |
| eeColorMinimapBackground | 미니맵 배경 |
| eeColorMinimapView | 미니맵 보기 |
| eeColorLinkIpv4 | IPv4 주소 |
| eeColorLinkIpv4Visited | IPv4 주소 (방문함) |
| eeColorLinkIpv6 | IPv6 주소 |
| eeColorLinkIpv6Visited | IPv6 주소 (방문함) |
| eeColorHexColor | 16진수 색상 - #ff0080 |
| eeColorRgbColor | RGB 색상 - rgb(255,0,128) |
| eeColorLineNumberHovered | 줄 번호 (가리킴) |
| eeColorRulerHovered | 눈금자/열 머리글 (가리킴) |
| eeColorLineNumberSel | 줄 번호 (선택한 줄) |
| eeColorRulerSel | 눈금자/열 머리글 (선택한 열) |
| eeColorLineNumberCurr | 줄 번호 (선택함) |
| eeColorRulerCurr | 눈금자/열 머리글 (선택함) |
| eeColorOpenFilter | 필터 열기 |
| eeColorMultiSelection | 다중 선택이 있는 줄 |
| eeColorValidatorError | 구문 검사 오류 |
| eeColorValidatorWarning | 구문 검사 경고 |
| eeColorValidatorMessage | 구문 검사 메시지 |
| eeColorEvenLines | 짝수 줄 |
| eeColorInvalidCharacters | 경고 문자들 |

개체가 검색 목록인 경우 검색 문자열 색의 번호를 지정합니다. 1은 검색 문자열 (1), 2는 검색 문자열 (2)를 나타내며, 이후도 마찬가지입니다.

## 예시

### \[JavaScript\]

다음 예시는 주석의 텍스트 색을 16진수로 표시합니다.

```javascript
item = document.Config.Display.ColorList.Item( eeColorComment );
alert( item.TextColor.toString( 16 ) );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
