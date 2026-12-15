# 바꾸기 식 구문

바꾸기 식은 정규식이나 숫자 범위를 사용하여 바꿀 때 사용할 수 있습니다.

**바꾸기** 대화 상자와 **파일 내 바꾸기** 대화 상자의 **바꾸기** 상자에서 다음 식을 사용할 수 있습니다.

| | |
| --- | --- |
| \\0 | 정규식 전체에 대한 역참조를 나타냅니다. |
| \\1 - \\9 | 역참조를 나타냅니다. 역참조는 이미 일치한 이전 하위 식에 대한 참조입니다. 참조 대상은 하위 식 자체가 아니라 하위 식이 일치한 내용입니다. 역참조는 이스케이프 문자 "\\"와 그 뒤의 숫자 "1"~"9"로 구성되며, "\\1"은 첫 번째 하위 식, "\\2"는 두 번째 하위 식 등을 가리킵니다. |
| $10, $11, $12, ... | 9보다 큰 역참조를 나타냅니다. \\k<10>, \\k<11>, \\k<12>, ...와 같습니다. |
| \\k\<name\> | 이름 있는 역참조를 나타냅니다. 이름 있는 역참조는 (?\<name\>expression) 형식을 사용하여 이전에 일치한 이름 있는 캡처 그룹에 대한 참조입니다. "name"이 숫자이면 \\1, \\2, \\3, ...과 같은 번호 역참조를 나타냅니다. |
| \\n | 개행 문자. |
| \\r | **파일 내 바꾸기**의 경우 캐리지 리턴. [개행 문자를 지정하려면](search_nl)도 참조하십시오. |
| \\t | 탭. |
| \\L | 이후에 바뀌는 모든 문자를 소문자로 만듭니다. |
| \\U | 이후에 바뀌는 모든 문자를 대문자로 만듭니다. |
| \\H | 이후에 바뀌는 모든 문자를 반각 문자로 만듭니다. |
| \\F | 이후에 바뀌는 모든 문자를 전각 문자로 만듭니다. |
| \\Nc | 이후에 바뀌는 모든 문자를 [유니코드 정규화 형식 C (정규 조합)](../../cmd/convert/unicode_norm_fc)로 변환합니다. |
| \\Nd | 이후에 바뀌는 모든 문자를 [유니코드 정규화 형식 D (정규 분해)](../../cmd/convert/unicode_norm_fd)로 변환합니다. |
| \\NC | 이후에 바뀌는 모든 문자를 [유니코드 정규화 형식 KC (호환 조합)](../../cmd/convert/unicode_norm_fkc)로 변환합니다. |
| \\ND | 이후에 바뀌는 모든 문자를 [유니코드 정규화 형식 KD (호환 분해)](../../cmd/convert/unicode_norm_fkd)로 변환합니다. |
| \\E | 이전의 \\L, \\U, \\F, \\H, \\Nc, \\Nd, \\NC 또는 \\ND를 해제합니다. |
| \\J | 식으로 JavaScript를 사용하도록 지정합니다. \\J는 바꾸기 식의 맨 앞에 두어야 합니다. 역참조와 함께 사용할 수 있습니다. 스크립트에서 **cell** 함수도 사용할 수 있습니다. [cell 함수 (베타)](#cell-function-beta)를 참조하십시오. |
| \\V | \\J와 같지만 **Chakra** 엔진 대신 **V8 JavaScript** 엔진을 사용합니다. |
| \\D | [**숫자 범위 식**](number_range_syntax)의 날짜/시간 유형을 사용하여 문자열을 일치시킨 경우 이 식은 날짜 형식을 지정합니다. **\\T**와 함께 사용할 수 있습니다. [사용 가능한 일, 월, 연도 형식 그림을 참조하십시오.](https://docs.microsoft.com/en-us/windows/win32/intl/day--month--year--and-era-format-pictures) [날짜 형식 예시](#date-format-example)를 참조하십시오. |
| \\T | [**숫자 범위 식**](number_range_syntax)의 날짜/시간 유형을 사용하여 문자열을 일치시킨 경우 이 식은 시간 형식을 지정합니다. **\\D**와 함께 사용할 수 있습니다. [사용 가능한 시, 분, 초 형식 그림을 참조하십시오.](https://docs.microsoft.com/en-us/windows/win32/intl/hour--minute--and-second-format-pictures) [시간 형식 예시](#time-format-example)를 참조하십시오. |
| (?Ntrue\_expression:false\_expression) | 하위 식 N이 일치했으면 true\_expression을 평가하여 출력하고, 그렇지 않으면 false\_expression을 평가하여 출력합니다. 예를 들어 (?1foo:bar)는 하위 식 \\1이 일치했으면 찾은 각 일치 항목을 foo로, 그렇지 않으면 bar로 바꿉니다. 또는 (?{1}foo:bar) 형식으로 식을 쓸 수도 있습니다. |
| $(Path) | 파일 경로. |
| $(Dir) | 파일 폴더. |
| $(Filename) | 확장명을 제외한 파일 이름. |
| $(FilenameEx) | 확장명을 포함한 파일 이름. |
| $(Ext) | 파일 확장명. |
| $(Lines) | 줄 수(**파일 내 바꾸기**에서는 사용할 수 없음). |
| $(CsvColumns) | CSV 열 수(**파일 내 바꾸기**에서는 사용할 수 없음). |

## cell 함수 (베타) {#cell-function-beta}

**\\J**도 지정한 경우 JavaScript에서 **cell** 함수를 사용할 수 있습니다. 이 함수는 지정한 CSV 셀의 텍스트를 가져옵니다.

<table><tbody><tr><th>바꾸기 식</th><th>의미</th></tr><tr><td>\J &quot;\0&quot; + &quot;abc&quot;</td><td>일치한 문자열과 &quot;abc&quot;를 연결합니다</td></tr><tr><td>\J &quot;\0&quot;.substr( 0, 5 );</td><td>일치한 문자열의 처음 5자를 반환합니다</td></tr><tr><td>\J \0 * 100;</td><td>일치한 숫자에 100을 곱합니다</td></tr><tr><td>\J parseFloat( \0 ).toFixed(2);</td><td>일치한 숫자를 소수점 이하 2자리로 반올림합니다</td></tr><tr><td>\J cell( -1 )</td><td>일치한 셀을 기준으로 왼쪽 이웃 셀의 텍스트를 반환합니다.</td></tr><tr><td>\J parseFloat( cell( -1 ) ) <br>+ parseFloat( cell( -2 ) ) </td><td>왼쪽에 있는 두 이웃 셀의 합계를 반환합니다</td></tr></tbody></table>

#### \[JavaScript\]

```javascript
str = cell( iColumn [, yLine [, flags ] ] );
```

### 매개 변수

_iColumn_

가져올 텍스트의 열 인덱스를 지정합니다. _flags_에 8을 지정하지 않으면 현재 위치로부터의 상대 위치로 나타냅니다.

_yLine_

가져올 텍스트의 줄 번호를 지정합니다. _flags_에 8을 지정하지 않으면 현재 위치로부터의 상대 위치로 나타냅니다. 생략하면 0이 지정됩니다.

_flags_

다음 값의 조합을 지정합니다. 0, 1, 2는 함께 사용할 수 없습니다. 생략하면 1이 지정됩니다.

|     |     |
| --- | --- |
| 0 | 반환되는 텍스트에 둘러싼 큰따옴표나 구분 기호가 포함되지 않을 수 있습니다. |
| 1 | 반환되는 텍스트에 둘러싼 큰따옴표가 포함될 수 있지만 구분 기호는 포함되지 않습니다. |
| 2 | 반환되는 텍스트에 둘러싼 큰따옴표와 구분 기호가 포함될 수 있습니다. |
| 8 | _iColumn_ 및 _yLine_ 매개 변수를 1부터 시작하는 절대값으로 나타냅니다. |

## 날짜 형식 예시 {#date-format-example}

일치한 날짜/시간이 "2022-03-31 21:30"인 경우: <table><tbody><tr><th>바꾸기 식</th><th>결과</th></tr><tr><td>\DM/d/yyyy</td><td>3/31/2022</td></tr><tr><!-- cspell:disable-next-line --><td>\DMMMM, d, yyyy</td><td>March 31, 2022</td></tr><tr><td>\D'month='M 'day='d \THH:mm</td><td>month=3 day=31 21:30</td></tr></tbody></table>

## 시간 형식 예시 {#time-format-example}

일치한 날짜/시간이 "2022-03-31 21:30"인 경우: <table><tbody><tr><th>바꾸기 식</th><th>결과</th></tr><tr><td>\THH:mm</td><td>21:30</td></tr><tr><td>\Th:mm tt</td><td>9:30 PM</td></tr><tr><td>\THH:mm\D-yyyy-MM-dd</td><td>21:30-2022-03-31</td></tr></tbody></table>

## 참고

최신 JavaScript/ECMAScript의 많은 새 메서드는 EmEditor에서 사용할 수 없습니다. \\J를 사용하는 경우 바꾸기 식은 Chakra(Microsoft Edge 레거시에 해당)를 사용하며 ECMAScript 5.1까지 지원하므로, ECMAScript 5.1 이후에 도입된 새 메서드는 지원되지 않습니다. 새 메서드를 사용하려면 V8 엔진을 사용하는 \\V를 사용하십시오.

## 참조

- [정규식 구문](search_regexp_syntax)
