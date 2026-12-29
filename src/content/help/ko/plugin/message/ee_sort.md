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

줄 또는 열이 정렬되면 S\_OK를, 문서에 필터가 적용되어 있는 경우 등 아무것도 정렬되지 않으면 S\_FALSE를 반환합니다. 음수 값은 실패를 의미합니다. SORT\_SELECTION\_ONLY를 지정했는데 아무것도 선택되지 않은 경우 반환 값은 E\_NO\_SELECTION입니다. `nNumOfColumns`가 0이거나 CSV 문서가 아닌 문서에서 열을 지정한 경우 반환 값은 E\_INVALIDARG입니다. 빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
