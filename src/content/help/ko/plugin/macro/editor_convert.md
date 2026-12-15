# Editor\_Convert

문자를 변환합니다. 이 인라인 함수를 사용하거나 [EE\_CONVERT](../message/ee_convert) 또는 [EE\_CONVERT\_EX](../message/ee_convert_ex) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_Convert( HWND hwnd, UINT nFlags, LPCWSTR szChars = NULL, LPCWSTR pszSeparator = NULL, UINT nSortFlags = 0, LPCWSTR pszLocale = NULL );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 소문자로 변환합니다. |
| FLAG\_MAKE\_UPPER | 대문자로 변환합니다. |
| FLAG\_HAN\_TO\_ZEN | 전자(전각) 문자로 변환합니다. |
| FLAG\_ZEN\_TO\_HAN | 반자(반각) 문자로 변환합니다. |
| FLAG\_CAPITALIZE | 각 단어의 첫 글자를 대문자로 변환합니다. |
| FLAG\_MAKE\_LOWER\_L | 소문자로 변환합니다(로캘 종속). |
| FLAG\_MAKE\_UPPER\_L | 대문자로 변환합니다(로캘 종속). |
| FLAG\_CAPITALIZE\_L | 각 단어의 첫 글자를 대문자로 변환합니다(로캘 종속). |
| FLAG\_CONVERT\_SELECT\_ALL | 전체 텍스트를 변환합니다. 이 플래그를 설정하지 않으면 EE\_CONVERT는 선택 영역의 문자만 변환합니다. |
| FLAG\_CONVERT\_KATA | 가타카나를 변환합니다. |
| FLAG\_CONVERT\_ALPHANUMERIC | 영문자와 숫자를 변환합니다. |
| FLAG\_CONVERT\_MARK | 기호를 변환합니다. |
| FLAG\_CONVERT\_SPACE | 공백을 변환합니다. |
| FLAG\_CONVERT\_KANA\_MARK | 가나 기호를 변환합니다. |
| FLAG\_CONVERT\_CUSTOM | FLAG\_HAN\_TO\_ZEN 또는 FLAG\_ZEN\_TO\_HAN을 지정한 경우 szChars 매개 변수로 변환할 개별 문자를 지정합니다. 이 값을 지정하면 szChars 매개 변수도 지정해야 하며, FLAG\_CONVERT\_KATA, FLAG\_CONVERT\_ALPHANUMERIC, FLAG\_CONVERT\_MARK, FLAG\_CONVERT\_SPACE, FLAG\_CONVERT\_KANA\_MARK 값은 무시됩니다. |
| FLAG\_JAPANESE\_YEN | U+005C (REVERSE SOLIDUS)를 U+FFE5 (FULLWIDTH YEN SIGN)로, 또는 그 반대로 변환합니다. |
| FLAG\_KOREAN\_WON | U+005C (REVERSE SOLIDUS)를 U+FFE6 (FULLWIDTH WON SIGN)으로, 또는 그 반대로 변환합니다. |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | U+0027 (APOSTROPHE)을 U+2019 (RIGHT SINGLE QUOTATION MARK)로, 또는 그 반대로 변환합니다. |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | U+0022 (QUOTATION MARK)를 U+201D (RIGHT DOUBLE QUOTATION MARK)로, 또는 그 반대로 변환합니다. |

`szChars`

FLAG\_CONVERT\_CUSTOM을 지정한 경우 변환할 개별 전각 문자의 조합을 설정할 수 있습니다. 사용하지 않으면 이 매개 변수를 NULL로 설정하십시오.

`pszSeparator`

열을 분리할 때 구분 기호로 사용할 문자열을 지정합니다.

`nSortFlags`

다음 값의 조합을 지정할 수 있습니다. 분리된 문자열을 정렬하려면 SORT\_ENABLED를 지정하고, 다른 플래그와 조합하여 정렬 동작을 지정합니다. 분리된 문자열 중 중복을 제거하려면 SORT\_DELETE\_DUPLICATE를 지정해야 합니다.

| 값 | 의미 |
| --- | --- |
| NORM\_IGNORECASE | 대/소문자를 무시합니다. |
| NORM\_IGNOREKANATYPE | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| NORM\_IGNORENONSPACE | 공간을 차지하지 않는 문자(결합 문자)를 무시합니다. |
| NORM\_IGNORESYMBOLS | 기호를 무시합니다. |
| NORM\_IGNOREWIDTH | 반각 문자와 전각 문자의 차이를 무시합니다. |
| SORT\_BINARY\_COMPARISON | 빠른 이진 비교를 사용하여 정렬합니다. 로캘 정보는 무시됩니다. |
| SORT\_DATE | 날짜와 시간을 정렬합니다. |
| SORT\_DELETE\_DUPLICATE | 분리된 문자열 중 중복을 제거합니다. |
| SORT\_DIGITSASNUMBERS | 알파벳 순으로 정렬할 때에도 숫자를 수치로 정렬합니다. |
| SORT\_ENABLED | 분리된 문자열을 정렬합니다. |
| SORT\_IGNORE\_PREFIX | 오름차순 정렬 또는 내림차순 정렬 명령을 사용할 때 앞에 있는 숫자가 아닌 문자를 무시합니다. |
| SORT\_IPV4 | IPv4 주소를 정렬합니다. |
| SORT\_IPV6 | IPv6 주소를 정렬합니다. |
| SORT\_LENGTH | 문자 수로 문자열을 정렬합니다. |
| SORT\_LENGTH\_VIEW | 최단길이부터 최장길이로 정렬 또는 최장길이부터 최단길이로 정렬 명령을 사용할 때 전각 문자를 2문자로 취급합니다. |
| SORT\_NUM | 숫자를 정렬합니다. |
| SORT\_GROUP\_IDENTICAL | 출현 빈도로 정렬할 때 동일한 문자열을 그룹으로 묶습니다. SORT\_OCCURRENCE와 함께 지정해야 합니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_RANDOM | 무작위로 정렬합니다. |
| SORT\_REVERSE | 역순으로 정렬합니다. |
| SORT\_STABLE | 안정적 정렬을 사용합니다. 안정적 정렬은 레코드의 상대적인 순서를 유지합니다. 안정적 정렬은 일반적으로 더 느립니다. |
| SORT\_STRINGSORT | 문장 부호를 기호와 같게 취급합니다. |
| SORT\_TEXT | 텍스트를 정렬합니다. |
| SORT\_WORDS | 단어 수로 문자열을 정렬합니다. |
| SPLIT\_DONT\_DISCARD\_EXTRA | `nLimit`가 0이 아닐 때 초과로 분리된 문자열을 버리지 않습니다. |

`pszLocale`

정렬에 사용할 로캘을 지정합니다. 비어 있으면 사용자 지정 대화 상자에서 지정한 로캘이 사용됩니다.

## 반환 값

메시지가 성공하면 반환 값은 0이 아닌 값입니다. 메시지가 실패하면 반환 값은 0입니다.

## 버전

버전 22.1 이상에서 지원됩니다.
