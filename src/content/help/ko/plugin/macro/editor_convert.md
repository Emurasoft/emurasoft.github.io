# Editor\_Convert

문자를 변환합니다. 이 인라인 함수를 사용하거나 [EE\_CONVERT](../message/ee_convert) 또는 [EE\_CONVERT\_EX](../message/ee_convert_ex) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_Convert( HWND hwnd, UINT nFlags, LPCWSTR szChars = NULL, LPCWSTR pszSeparator = NULL, UINT nSortFlags = 0, LPCWSTR pszLocale = NULL );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

FLAG\_MAKE\_LOWER부터 FLAG\_SORT\_SPLIT\_STRINGS까지의 값 중 하나를 지정합니다. 이 값들은 서로 조합할 수 없습니다. 이 값에 FLAG\_CONVERT\_SELECT\_ALL과 그 뒤에 나오는 값을 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 소문자로 변환합니다. |
| FLAG\_MAKE\_UPPER | 대문자로 변환합니다. |
| FLAG\_HAN\_TO\_ZEN | 전각 문자로 변환합니다. |
| FLAG\_ZEN\_TO\_HAN | 반각 문자로 변환합니다. |
| FLAG\_CAPITALIZE | 각 단어의 첫 글자를 대문자로 변환합니다. |
| FLAG\_MAKE\_LOWER\_L | 소문자로 변환합니다(로캘 종속). |
| FLAG\_MAKE\_UPPER\_L | 대문자로 변환합니다(로캘 종속). |
| FLAG\_CAPITALIZE\_L | 각 단어의 첫 글자를 대문자로 변환합니다(로캘 종속). |
| FLAG\_NORM\_FORM\_C | 정규화 형식 C(NFC)로 정규화합니다. |
| FLAG\_NORM\_FORM\_D | 정규화 형식 D(NFD)로 정규화합니다. |
| FLAG\_NORM\_FORM\_KC | 정규화 형식 KC(NFKC)로 정규화합니다. |
| FLAG\_NORM\_FORM\_KD | 정규화 형식 KD(NFKD)로 정규화합니다. |
| FLAG\_TRIM\_RIGHT | 뒤쪽 공백을 삭제합니다. |
| FLAG\_TRIM\_LEFT | 앞쪽 공백을 삭제합니다. |
| FLAG\_INDENT | 선택한 줄을 들여씁니다. 버전 24.0 이상에서 지원됩니다. |
| FLAG\_UNINDENT | 선택한 줄의 들여쓰기를 해제합니다. 버전 24.0 이상에서 지원됩니다. |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | 문자를 HTML 문자 참조로 인코딩합니다. |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | 문자를 HTML 문자 엔터티 참조로 인코딩합니다. |
| FLAG\_DECODE\_HTML\_CHAR\_REF | HTML 문자 참조를 디코딩합니다. |
| FLAG\_ENCODE\_UCN | 문자를 유니버설 문자 이름으로 인코딩합니다. |
| FLAG\_DECODE\_UCN | 유니버설 문자 이름을 디코딩합니다. |
| FLAG\_ENCODE\_PERCENT | 문자를 퍼센트 인코딩으로 인코딩합니다. |
| FLAG\_ENCODE\_PERCENT\_UTF8 | 문자를 UTF-8의 퍼센트 인코딩으로 인코딩합니다. |
| FLAG\_DECODE\_PERCENT | 퍼센트 인코딩을 디코딩합니다. |
| FLAG\_DECODE\_PERCENT\_UTF8 | UTF-8의 퍼센트 인코딩을 디코딩합니다. |
| FLAG\_ENCODE\_BASE64 | Base64로 인코딩합니다. |
| FLAG\_ENCODE\_BASE64\_UTF8 | UTF-8의 Base64로 인코딩합니다. |
| FLAG\_DECODE\_BASE64 | Base64를 디코딩합니다. |
| FLAG\_DECODE\_BASE64\_UTF8 | UTF-8의 Base64를 디코딩합니다. |
| FLAG\_DECODE\_MIME\_BASE64 | MIME Base64를 디코딩합니다. 버전 22.5.1 이상에서 지원됩니다. |
| FLAG\_MARKDOWN\_TO\_HTML | Markdown을 HTML로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_HTML\_TO\_MARKDOWN | HTML을 Markdown으로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_MARKDOWN\_TO\_TEXT | Markdown을 일반 텍스트로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_HTML\_TO\_TEXT | HTML을 일반 텍스트로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_SORT\_SPLIT\_STRINGS | 선택 영역의 문자열을 `pszSeparator` 매개 변수로 분리하고, 분리된 문자열을 `nSortFlags` 매개 변수의 지정에 따라 정렬하거나 중복을 제거합니다. `pszSeparator`는 비어 있으면 안 되며, `nSortFlags`에는 SORT\_ENABLED 또는 SORT\_DELETE\_DUPLICATE가 포함되어야 합니다. |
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

FLAG\_HAN\_TO\_ZEN 또는 FLAG\_ZEN\_TO\_HAN을 지정하는 경우 FLAG\_CONVERT\_KATA, FLAG\_CONVERT\_ALPHANUMERIC, FLAG\_CONVERT\_MARK, FLAG\_CONVERT\_SPACE, FLAG\_CONVERT\_KANA\_MARK, FLAG\_CONVERT\_CUSTOM 중 하나 이상도 지정해야 합니다. 그렇지 않으면 변환이 실패합니다.

`szChars`

FLAG\_CONVERT\_CUSTOM을 지정한 경우 변환할 개별 문자의 조합을 설정할 수 있습니다. FLAG\_HAN\_TO\_ZEN으로 전각 문자로 변환하는 경우에도 문자의 전각 형태를 지정하십시오. 사용하지 않으면 이 매개 변수를 NULL로 설정하십시오.

`pszSeparator`

문자열을 분리할 때 구분 기호로 사용할 문자열을 지정합니다. 이 매개 변수는 FLAG\_SORT\_SPLIT\_STRINGS를 지정한 경우에만 사용됩니다.

`nSortFlags`

이 매개 변수는 FLAG\_SORT\_SPLIT\_STRINGS를 지정한 경우에만 사용됩니다. 다음 값의 조합을 지정할 수 있습니다. 분리된 문자열을 정렬하려면 SORT\_ENABLED를 지정하고, 다른 플래그와 조합하여 정렬 동작을 지정합니다. 분리된 문자열 중 중복을 제거하려면 SORT\_DELETE\_DUPLICATE를 지정해야 합니다.

| 값 | 의미 |
| --- | --- |
| NORM\_IGNORECASE | 대/소문자를 무시합니다. |
| NORM\_IGNOREKANATYPE | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| NORM\_IGNORENONSPACE | 공간을 차지하지 않는 문자(결합 문자)를 무시합니다. |
| NORM\_IGNORESYMBOLS | 기호를 무시합니다. |
| NORM\_IGNOREWIDTH | 반각 문자와 전각 문자의 차이를 무시합니다. |
| SORT\_ASCEND | 오름차순으로 정렬합니다. 이 플래그를 지정하지 않으면 내림차순으로 정렬합니다. |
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

`pszLocale`

정렬에 사용할 로캘을 지정합니다. 비어 있으면 사용자 지정 대화 상자에서 지정한 로캘이 사용됩니다.

## 반환 값

메시지가 성공하면 반환 값은 0이 아닌 값입니다. 메시지가 실패하면 반환 값은 0입니다. 변경된 내용이 없어도 메시지는 성공합니다. 문서가 읽기 전용이거나, 아무것도 선택되지 않았는데 FLAG\_CONVERT\_SELECT\_ALL을 지정하지 않으면 메시지는 실패합니다. 아무것도 선택되지 않은 경우 FLAG\_INDENT와 FLAG\_UNINDENT는 현재 줄을 변환합니다.

## 예시

다음 예시는 선택한 텍스트를 대문자로 변환합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Convert( hwndView, FLAG_MAKE_UPPER );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 22.1 이상에서 지원됩니다.
