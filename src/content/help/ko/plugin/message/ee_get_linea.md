# EE\_GET\_LINEA

지정한 줄의 ANSI 텍스트를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetLineA](../macro/editor_getlinea) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_LINEA
wParam = (WPARAM) (GET_LINE_INFO*) pGetLineInfo;
lParam = (LPARAM) (LPSTR) szString;
```

## 매개 변수

`pGetLineInfo`

[GET\_LINE\_INFO](../structure/get_line_info) 구조체에 대한 포인터를 지정합니다.

`szString`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

_pGetLineInfo->cch_가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(바이트 단위)입니다. _pGetLineInfo->cch_가 0이 아니면 반환 값은 사용되지 않습니다.
