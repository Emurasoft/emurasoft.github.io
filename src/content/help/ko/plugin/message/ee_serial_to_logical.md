# EE\_SERIAL\_TO\_LOGICAL

일련 위치를 논리 좌표로 변환합니다. 일련 위치는 전체 텍스트의 시작부터 센 문자의 0부터 시작하는 인덱스입니다. 개행도 셉니다. CR+LF는 두 문자로, CR만 또는 LF만은 한 문자로 셉니다. 이 메시지를 명시적으로 보내거나 [Editor\_SerialToLogical](../macro/editor_serialtological) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SERIAL_TO_LOGICAL
wParam = (WPARAM) (UINT_PTR) nSerial;
lParam = (LPARAM) (POINT_PTR*) pptLogical;
```

## 매개 변수

`nSerial`

변환할 일련 위치를 지정합니다. 위치가 텍스트의 끝을 넘으면 텍스트 끝의 좌표가 반환됩니다.

`pptLogical`

변환된 논리 좌표를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.
