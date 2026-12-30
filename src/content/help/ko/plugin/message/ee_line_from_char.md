# EE\_LINE\_FROM\_CHAR

지정한 문자 인덱스(일련 위치)를 포함하는 줄의 인덱스를 가져옵니다. 문자 인덱스는 전체 텍스트의 시작부터 센 문자의 0부터 시작하는 인덱스입니다. 개행도 셉니다. CR+LF는 두 문자로, CR만 또는 LF만은 한 문자로 셉니다. 이 메시지를 명시적으로 보내거나 [Editor\_LineFromChar](../macro/editor_linefromchar) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_LINE_FROM_CHAR
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (UINT_PTR) nSerialIndex;
```

## 매개 변수

`nLogical`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |

`nSerialIndex`

줄 번호를 가져올 줄에 포함된 문자의 문자 인덱스를 지정합니다. 이 매개 변수가 -1이면 EE\_LINE\_FROM\_CHAR는 현재 줄(커서가 있는 줄)의 줄 번호를 가져옵니다.

## 반환 값

반환 값은 `nSerialIndex`로 지정한 문자 인덱스를 포함하는 줄의 0부터 시작하는 줄 번호입니다. 버전 26.5.3 이하에서는 빠른 보기 모드에서 표시 좌표를 사용해도 필터로 숨겨진 줄이 포함됩니다.
