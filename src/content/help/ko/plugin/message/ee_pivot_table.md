# EE\_PIVOT\_TABLE

CSV 문서에서 피벗 테이블을 만듭니다. 이 메시지를 명시적으로 보내거나 [Editor\_PivotTable](../macro/editor_pivottable) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_PIVOT_TABLE
wParam = (WPARAM)(PIVOT_TABLE_INFO*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[PIVOT\_TABLE\_INFO](../structure/pivot_table_info) 구조체에 대한 포인터를 지정합니다.

## 반환 값

실패하면 반환 값은 음수 값입니다.

빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

## 버전

버전 21.4 이상에서 지원됩니다.
