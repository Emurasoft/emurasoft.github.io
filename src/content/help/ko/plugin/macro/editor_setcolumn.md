# Editor\_SetColumn

텍스트의 열을 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_COLUMN](../message/ee_set_column) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_SetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 0 또는 양수이고, 실패하면 음수입니다.
