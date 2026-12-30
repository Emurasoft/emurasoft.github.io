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

성공하면 반환 값은 종료 NULL을 포함하여 텍스트를 가져오는 데 필요한 버퍼의 크기(문자 단위)이고, 실패하면 음수입니다. 반환 값은 텍스트를 가져오는 데 필요한 정확한 크기보다 클 수 있습니다. 빠른 보기 모드에서는 지금까지 표시된 열만 가져올 수 있으며, 텍스트가 67,108,864자보다 길어도 실패합니다. 버전 26.5.3 이하에서는 그 밖의 열에 대해 오류 대신 빈 문자열이 반환됩니다.

## 버전

버전 16.8 이상에서 지원됩니다.
