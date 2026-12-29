# EE\_SPLIT\_COLUMN

현재 CSV 문서의 지정한 열을 분리합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SplitColumn](../macro/editor_splitcolumn) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SPLIT_COLUMN
wParam = (WPARAM)(SPLIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[SPLIT\_COLUMN\_INFO](../structure/split_column_info) 구조체에 대한 포인터를 지정합니다.

## 반환 값

실패하면 반환 값은 음수입니다.

빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 버전

버전 19.9 이상에서 지원됩니다.
