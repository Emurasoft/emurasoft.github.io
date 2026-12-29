# EE\_GET\_ACCEL\_ARRAY

바로 가기 키의 배열을 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetAccelArray](../macro/editor_getaccelarray) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_ACCEL_ARRAY
wParam = (UINT) nBufSize;
lParam = (ACCEL*) pAccel;
```

## 매개 변수

`nBufSize`

바로 가기 키 배열을 받을 버퍼의 크기를 ACCEL 단위로 지정합니다. 필요한 크기보다 작으면 아무것도 복사되지 않습니다. 0이면 `pAccel`은 NULL일 수 있습니다.

`pAccel`

ACCEL 구조체의 배열을 받을 버퍼에 대한 포인터를 지정합니다.

## 반환 값

반환 값은 바로 가기 키 배열을 받는 데 필요한 버퍼의 크기(ACCEL 단위)입니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
