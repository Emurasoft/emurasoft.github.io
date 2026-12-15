# EE\_REARRANGE\_COLUMNS

CSV 열을 재정렬합니다. 이 메시지를 명시적으로 보내거나 [Editor\_RearrangeColumns](../macro/editor_rearrangecolumns) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_REARRANGE_COLUMNS
wParam = (WPARAM) (REARRANGE_COLULMNS_INFO*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[REARRANGE\_COLUMNS\_INFO](../structure/rearrange_columns_info) 구조체에 대한 포인터를 지정합니다.

## 반환 값

메시지가 성공하면 반환 값은 0입니다. 메시지가 실패하면 반환 값은 0이 아닌 값입니다.

## 버전

버전 22.1 이상에서 지원됩니다.
