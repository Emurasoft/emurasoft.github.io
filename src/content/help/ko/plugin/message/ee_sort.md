# EE\_SORT

문서를 정렬합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Sort](../macro/editor_sort) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SORT
wParam = 0;
lParam = (LPARAM) (SORT_INFO*) pSortInfo;
```

## 매개 변수

`pSortInfo`

[SORT\_INFO](../structure/sort_info) 구조체에 대한 포인터입니다.

## 반환 값

HRESULT 값을 반환합니다. 0 또는 양수 값은 성공을, 음수 값은 실패를 의미합니다.

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
