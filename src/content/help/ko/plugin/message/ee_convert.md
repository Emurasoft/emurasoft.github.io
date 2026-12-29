# EE\_CONVERT

문자를 변환합니다. 이 메시지를 명시적으로 보낼 수 있습니다. [Editor\_Convert](../macro/editor_convert) 인라인 함수는 대신 [EE\_CONVERT\_EX](ee_convert_ex) 메시지를 보냅니다.

```cpp
EE_CONVERT
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szChars;
```

## 매개 변수

`nFlags`

FLAG\_MAKE\_LOWER부터 FLAG\_HTML\_TO\_TEXT까지의 값 중 하나를 지정합니다. 이 값들은 서로 조합할 수 없습니다. 이 값에 FLAG\_CONVERT\_SELECT\_ALL과 그 뒤에 나오는 값을 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 소문자로 변환합니다. |
| FLAG\_MAKE\_UPPER | 대문자로 변환합니다. |
| FLAG\_HAN\_TO\_ZEN | 전각 문자로 변환합니다. |
| FLAG\_ZEN\_TO\_HAN | 반각 문자로 변환합니다. |
| FLAG\_CAPITALIZE | 각 단어의 첫 글자를 대문자로 변환합니다. |
| FLAG\_MAKE\_LOWER\_L | 소문자로 변환합니다(로캘 종속). 버전 21.4 이상에서 지원됩니다. |
| FLAG\_MAKE\_UPPER\_L | 대문자로 변환합니다(로캘 종속). 버전 21.4 이상에서 지원됩니다. |
| FLAG\_CAPITALIZE\_L | 각 단어의 첫 글자를 대문자로 변환합니다(로캘 종속). 버전 21.4 이상에서 지원됩니다. |
| FLAG\_NORM\_FORM\_C | 정규화 형식 C(NFC)로 정규화합니다. 버전 19.8 이상에서 지원됩니다. |
| FLAG\_NORM\_FORM\_D | 정규화 형식 D(NFD)로 정규화합니다. 버전 19.8 이상에서 지원됩니다. |
| FLAG\_NORM\_FORM\_KC | 정규화 형식 KC(NFKC)로 정규화합니다. 버전 19.8 이상에서 지원됩니다. |
| FLAG\_NORM\_FORM\_KD | 정규화 형식 KD(NFKD)로 정규화합니다. 버전 19.8 이상에서 지원됩니다. |
| FLAG\_TRIM\_RIGHT | 줄 끝의 공백을 삭제합니다. 버전 21.4 이상에서 지원됩니다. |
| FLAG\_TRIM\_LEFT | 줄 앞의 공백을 삭제합니다. 버전 21.4 이상에서 지원됩니다. |
| FLAG\_INDENT | 줄을 들여씁니다. 버전 24.0 이상에서 지원됩니다. |
| FLAG\_UNINDENT | 줄을 내어씁니다. 버전 24.0 이상에서 지원됩니다. |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | HTML 문자 참조로 인코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | HTML 문자 엔터티 참조로 인코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_DECODE\_HTML\_CHAR\_REF | HTML 문자 참조를 디코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_ENCODE\_UCN | 유니버설 문자 이름으로 인코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_DECODE\_UCN | 유니버설 문자 이름을 디코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_ENCODE\_PERCENT | 퍼센트 인코딩으로 인코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_ENCODE\_PERCENT\_UTF8 | 퍼센트 인코딩(UTF-8)으로 인코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_DECODE\_PERCENT | 퍼센트 인코딩을 디코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_DECODE\_PERCENT\_UTF8 | 퍼센트 인코딩(UTF-8)을 디코딩합니다. 버전 21.3 이상에서 지원됩니다. |
| FLAG\_ENCODE\_BASE64 | Base64로 인코딩합니다. 버전 21.4 이상에서 지원됩니다. |
| FLAG\_ENCODE\_BASE64\_UTF8 | Base64(UTF-8)로 인코딩합니다. 버전 21.4 이상에서 지원됩니다. |
| FLAG\_DECODE\_BASE64 | Base64를 디코딩합니다. 버전 21.4 이상에서 지원됩니다. |
| FLAG\_DECODE\_BASE64\_UTF8 | Base64(UTF-8)를 디코딩합니다. 버전 21.4 이상에서 지원됩니다. |
| FLAG\_DECODE\_MIME\_BASE64 | MIME Base64를 디코딩합니다. 버전 22.5.1 이상에서 지원됩니다. |
| FLAG\_MARKDOWN\_TO\_HTML | Markdown을 HTML로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_HTML\_TO\_MARKDOWN | HTML을 Markdown으로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_MARKDOWN\_TO\_TEXT | Markdown을 일반 텍스트로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_HTML\_TO\_TEXT | HTML을 일반 텍스트로 변환합니다. 버전 25.0 이상에서 지원됩니다. |
| FLAG\_CONVERT\_SELECT\_ALL | 전체 텍스트를 변환합니다. 이 플래그를 설정하지 않으면 EE\_CONVERT는 선택 영역의 문자만 변환합니다. |
| FLAG\_CONVERT\_KATA | 가타카나를 변환합니다. |
| FLAG\_CONVERT\_ALPHANUMERIC | 영문자와 숫자를 변환합니다. |
| FLAG\_CONVERT\_MARK | 기호를 변환합니다. |
| FLAG\_CONVERT\_SPACE | 공백을 변환합니다. |
| FLAG\_CONVERT\_KANA\_MARK | 가나 기호를 변환합니다. |
| FLAG\_CONVERT\_CUSTOM | FLAG\_HAN\_TO\_ZEN 또는 FLAG\_ZEN\_TO\_HAN을 지정한 경우 szChars 매개 변수로 변환할 개별 문자를 지정합니다. 이 값을 지정하면 szChars 매개 변수도 지정해야 하며, FLAG\_CONVERT\_KATA, FLAG\_CONVERT\_ALPHANUMERIC, FLAG\_CONVERT\_MARK, FLAG\_CONVERT\_SPACE, FLAG\_CONVERT\_KANA\_MARK 값은 무시됩니다. 버전 19.1 이상에서 지원됩니다. |
| FLAG\_JAPANESE\_YEN | U+005C (REVERSE SOLIDUS)를 U+FFE5 (FULLWIDTH YEN SIGN)로, 또는 그 반대로 변환합니다. |
| FLAG\_KOREAN\_WON | U+005C (REVERSE SOLIDUS)를 U+FFE6 (FULLWIDTH WON SIGN)으로, 또는 그 반대로 변환합니다. |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | U+0027 (APOSTROPHE)을 U+2019 (RIGHT SINGLE QUOTATION MARK)로, 또는 그 반대로 변환합니다. 버전 19.1 이상에서 지원됩니다. |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | U+0022 (QUOTATION MARK)를 U+201D (RIGHT DOUBLE QUOTATION MARK)로, 또는 그 반대로 변환합니다. 버전 19.1 이상에서 지원됩니다. |

FLAG\_HAN\_TO\_ZEN 또는 FLAG\_ZEN\_TO\_HAN을 지정하는 경우 FLAG\_CONVERT\_KATA, FLAG\_CONVERT\_ALPHANUMERIC, FLAG\_CONVERT\_MARK, FLAG\_CONVERT\_SPACE, FLAG\_CONVERT\_KANA\_MARK, FLAG\_CONVERT\_CUSTOM 중 하나 이상도 지정해야 합니다. 그렇지 않으면 변환이 실패합니다.

`szChars`

FLAG\_CONVERT\_CUSTOM을 지정한 경우 변환할 개별 전각 문자의 조합을 설정할 수 있습니다. 사용하지 않으면 이 매개 변수를 NULL로 설정하십시오.

## 반환 값

메시지가 성공하면 반환 값은 0이 아닌 값입니다. 메시지가 실패하면 반환 값은 0입니다. 변경된 내용이 없어도 메시지는 성공합니다. 문서가 읽기 전용이거나, 아무것도 선택되지 않았는데 FLAG\_CONVERT\_SELECT\_ALL을 지정하지 않으면 메시지는 실패합니다. 아무것도 선택되지 않은 경우 FLAG\_INDENT와 FLAG\_UNINDENT는 현재 줄을 변환합니다. 빠른 보기 모드에서는 메시지가 항상 실패합니다. 대신 [EE\_CONVERT\_EX](ee_convert_ex) 메시지를 사용하십시오.
