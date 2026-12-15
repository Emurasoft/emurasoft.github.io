# Editor\_GetColumn

CSV 모드에서 텍스트의 열을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_COLUMN](../message/ee_get_column) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 종료 NULL을 포함하여 텍스트를 가져오는 데 필요한 버퍼의 크기(문자 단위)이고, 실패하면 음수입니다. 반환 값은 텍스트를 가져오는 데 필요한 정확한 크기보다 클 수 있습니다.
