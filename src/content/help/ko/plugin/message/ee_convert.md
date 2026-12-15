# EE\_CONVERT

문자를 변환합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Convert](../macro/editor_convert) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_CONVERT
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szChars;
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 소문자로 변환합니다. |
| FLAG\_MAKE\_UPPER | 대문자로 변환합니다. |
| FLAG\_HAN\_TO\_ZEN | 전자(전각) 문자로 변환합니다. |
| FLAG\_ZEN\_TO\_HAN. | 반자(반각) 문자로 변환합니다. |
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

## 반환 값

메시지가 성공하면 반환 값은 0이 아닌 값입니다. 메시지가 실패하면 반환 값은 0입니다.
