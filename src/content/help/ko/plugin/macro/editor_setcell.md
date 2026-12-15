# Editor\_SetCell

지정한 셀의 텍스트를 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_CELL](../message/ee_set_cell) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pCellInfo`

[GET\_CELL\_INFO](../structure/get_cell_info) 구조체에 대한 포인터입니다.

`szString`

설정할 문자열을 지정합니다.

## 반환 값

성공하면 반환 값은 0 또는 양수이고, 실패하면 음수입니다.
