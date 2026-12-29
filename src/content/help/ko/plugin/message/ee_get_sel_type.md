# EE\_GET\_SEL\_TYPE

선택 상태의 유형을 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetSelType](../macro/editor_getseltype) 인라인 함수 또는 [Editor\_GetSelTypeEx](../macro/editor_getseltypeex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM)0;
```

## 매개 변수

`bNeedAlways`

이 매개 변수가 TRUE이면 EE\_GET\_SEL\_TYPE은 아무것도 선택되지 않은 경우에도 선택 상태의 유형을 반환합니다. 이 매개 변수가 FALSE이면 아무것도 선택되지 않은 경우 EE\_GET\_SEL\_TYPE은 SEL\_TYPE\_NONE을 반환합니다.

## 반환 값

다음 값의 조합을 반환합니다. SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, SEL\_TYPE\_BOX는 서로 조합할 수 없습니다. SEL\_TYPE\_KEYBOARD, SEL\_TYPE\_KEEP, SEL\_TYPE\_MULTI, SEL\_TYPE\_SELECTED는 다른 값과 조합할 수 있습니다. 이 값들을 제외한 유형을 가져오려면 `(nSelType & SEL_TYPE_MASK)`를 사용하십시오. bNeedAlways가 TRUE이고 텍스트가 선택되어 있으면 SEL\_TYPE\_SELECTED와의 논리합이 반환됩니다. bNeedAlways가 FALSE이면 SEL\_TYPE\_SELECTED는 사용되지 않습니다.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_NONE | 아무것도 선택되지 않았습니다. |
| SEL\_TYPE\_CHAR | 문자가 선택되었습니다. |
| SEL\_TYPE\_LINE | 줄이 선택되었습니다. |
| SEL\_TYPE\_BOX | 세로 영역이 선택되었습니다. |
| SEL\_TYPE\_KEYBOARD | 키보드로 선택되었습니다. |
| SEL\_TYPE\_KEEP | 커서가 이동하는 동안 선택 영역이 유지됩니다. |
| SEL\_TYPE\_MULTI | 다중 선택을 사용할 수 있습니다. |
| SEL\_TYPE\_SELECTED | 선택됨(bNeedAlways = TRUE인 경우). |

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다. 단, bNeedAlways는 버전 5.00 이상에서 지원됩니다. 이전 버전에서는 bNeedAlways가 FALSE로 간주됩니다.
