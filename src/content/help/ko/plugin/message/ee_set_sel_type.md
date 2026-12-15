# EE\_SET\_SEL\_TYPE

선택 상태의 유형을 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetSelType](../macro/editor_setseltype) 인라인 함수 또는 [Editor\_SetSelTypeEx](../macro/editor_setseltypeex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM) nSelType;
```

## 매개 변수

`bNeedAlways`

이 매개 변수가 TRUE이면 아무것도 선택되지 않은 경우에도 선택 상태의 유형을 설정할 수 있습니다. 이 매개 변수가 FALSE이면 SEL\_TYPE\_NONE은 선택을 취소합니다.

`nSelType`

다음 값의 조합을 지정할 수 있습니다. 단, SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, SEL\_TYPE\_BOX는 서로 조합할 수 없습니다. SEL\_TYPE\_KEYBOARD만 SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE 또는 SEL\_TYPE\_BOX와 조합할 수 있습니다.

|     |     |
| --- | --- |
| SEL\_TYPE\_NONE | 선택되지 않음. |
| SEL\_TYPE\_CHAR | 스트림 선택 모드. |
| SEL\_TYPE\_LINE | 줄 선택 모드. |
| SEL\_TYPE\_BOX | 세로 선택 모드. |
| SEL\_TYPE\_KEYBOARD | 키보드 선택 모드를 지정합니다. 이 값은 다른 값과 조합할 수 있습니다. |
| SEL\_TYPE\_KEEP | **문자 선택** 또는 **줄 선택**을 다시 선택했을 때처럼, 커서 키가 선택 영역 없이 커서를 이동하는 동안 선택 영역을 유지합니다. 이 값은 다중 선택이 사용 가능한 경우에만 유효하며, SEL\_TYPE\_KEYBOARD도 지정하면 무시됩니다. |

## 반환 값

사용되지 않습니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다. 단, bNeedAlways는 버전 5.00 이상에서 지원됩니다. 이전 버전에서는 bNeedAlways가 FALSE로 간주됩니다.
