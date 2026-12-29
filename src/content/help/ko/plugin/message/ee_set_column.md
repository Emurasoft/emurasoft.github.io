# EE\_SET\_COLUMN

CSV 모드에서 텍스트의 열을 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetColumn](../macro/editor_setcolumn) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## 매개 변수

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 0 또는 양수이고, 실패하면 음수입니다.

빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 버전

버전 16.7 이상에서 지원됩니다.
