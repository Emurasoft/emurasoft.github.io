# EE\_GET\_COLUMN

CSV 모드에서 텍스트의 열을 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetColumn](../macro/editor_getcolumn) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## 매개 변수

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 종료 NULL을 포함하여 텍스트를 가져오는 데 필요한 버퍼의 크기(문자 단위)이고, 실패하면 음수입니다. 반환 값은 텍스트를 가져오는 데 필요한 정확한 크기보다 클 수 있습니다.

## 버전

버전 16.8 이상에서 지원됩니다.
