# EE\_UNPIVOT

CSV 데이터를 평면화하여 열을 행으로 변환합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Unpivot](../macro/editor_unpivot) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_UNPIVOT
wParam = (WPARAM)(UNPIVOT_INFO*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[UNPIVOT\_INFO](../structure/unpivot_info) 구조체에 대한 포인터를 지정합니다.

## 반환 값

실패하면 반환 값은 음수 값입니다.

버전 26.5.3 이하에서는 변환 자체가 실패하더라도 매개 변수가 올바르면 반환 값은 S\_OK입니다.

빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

## 버전

버전 21.4 이상에서 지원됩니다.
