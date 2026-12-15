# Editor\_GetLineA

지정한 줄의 ANSI 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_LINEA](../message/ee_get_linea) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetLineA( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPSTR szString );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pGetLineInfo`

[GET\_LINE\_INFO](../structure/get_line_info) 구조체에 대한 포인터입니다.

`szString`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

_pGetLineInfo->cch_가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(바이트 단위)입니다. _pGetLineInfo->cch_가 0이 아니면 반환 값은 사용되지 않습니다.
