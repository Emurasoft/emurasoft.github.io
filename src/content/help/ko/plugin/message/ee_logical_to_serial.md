# EE\_LOGICAL\_TO\_SERIAL

논리 좌표를 일련 위치로 변환합니다. 일련 위치는 전체 텍스트의 시작부터 센 문자의 0부터 시작하는 인덱스입니다. 개행도 셉니다. CR+LF는 두 문자로, CR만 또는 LF만은 한 문자로 셉니다. 이 메시지를 명시적으로 보내거나 [Editor\_LogicalToSerial](../macro/editor_logicaltoserial) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_LOGICAL_TO_SERIAL
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptLogical
```

## 매개 변수

`pptLogical`

변환할 논리 좌표를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 위치는 문서에 존재해야 합니다. 줄의 끝이나 문서의 끝을 넘는 위치를 지정하면 잘못된 값이 반환됩니다.

## 반환 값

일련 위치를 반환합니다.
