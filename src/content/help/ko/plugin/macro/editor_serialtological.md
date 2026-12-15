# Editor\_SerialToLogical

일련 위치를 논리 좌표로 변환합니다. 일련 위치는 전체 텍스트의 시작부터 센 문자의 0부터 시작하는 인덱스입니다. 이 인라인 함수를 사용하거나 [EE\_SERIAL\_TO\_LOGICAL](../message/ee_serial_to_logical) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SerialToLogical( HWND hwnd, UINT_PTR nSerial, POINT_PTR* pptLogical );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nSerial`

변환할 일련 위치를 지정합니다.

`pptLogical`

변환된 논리 좌표를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.
