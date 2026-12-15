# Editor\_GetCell

지정한 셀의 유니코드 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_CELL](../message/ee_get_cell) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pGetCellInfo`

[GET\_CELL\_INFO](../structure/get_cell_info) 구조체에 대한 포인터입니다.

`szString`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

_pGetCellInfo->cch_가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. _pGetCellInfo->cch_가 0이 아니면 반환 값은 사용되지 않습니다. _pGetCellInfo->iColumn_이 -1이면 반환 값은 열의 수입니다.
