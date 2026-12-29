# EE\_ENUM\_HIGHLIGHT

강조 표시할 문자열을 열거합니다. 이 메시지를 명시적으로 보내거나 [Editor\_EnumHighlight](../macro/editor_enumhighlight) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_ENUM_HIGHLIGHT
wParam = (WPARAM) (size_t) cchBuf;
lParam = (LPARAM) (LPWSTR) pBuf;
```

## 매개 변수

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다. 강조 표시할 문자열 목록의 끝에 null 문자 두 개가 추가된다는 점에 유의하십시오. 0을 지정하면 이 메시지는 강조 표시할 문자열 목록을 가져오는 데 필요한 크기를 반환합니다.

`pBuf`

강조 표시할 문자열 목록을 받을 버퍼에 대한 포인터를 지정합니다. 이 버퍼에는 각각 null 문자로 구분된 강조 표시할 문자열의 목록이 저장됩니다. 목록의 끝에는 null 문자 두 개가 추가됩니다. `cchBuf`가 0이면 `pBuf`는 NULL일 수 있습니다.

각 문자열의 첫 번째 문자는 색과 다음 값의 조합을 나타냅니다.

| 값 | 의미 |
| --- | --- |
| 0부터 9까지 | 색. 마스크에는 HIGHLIGHT\_COLOR\_MASK를 사용합니다. |
| HIGHLIGHT\_WORD | 단어 단위로만 일치. |
| HIGHLIGHT\_RIGHT\_SIDE | 오른쪽을 강조 표시. |
| HIGHLIGHT\_INSIDE\_TAG | 태그 안에서만. |
| HIGHLIGHT\_REG\_EXP | 정규식. |
| HIGHLIGHT\_CASE | 대/소문자 구분. |
| HIGHLIGHT\_RIGHT\_ALL | 오른쪽 전체를 강조 표시. |

이 문자는 0일 수도 있으므로 빈 문자열이 항상 목록의 끝은 아닙니다. 반환된 크기까지 읽으십시오.

## 반환 값

반환 값은 강조 표시할 문자열 목록을 가져오는 데 필요한 크기입니다.

## 버전

버전 7.00 이상에서 지원됩니다.
