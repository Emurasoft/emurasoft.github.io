# EE\_SHOW\_TIP

도구 설명을 표시하거나 숨깁니다. 이 메시지를 명시적으로 보내거나 [Editor\_ShowTip](../macro/editor_showtip) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SHOW_TIP
wParam = (WPARAM) 0;
lParam = (LPARAM) (TIP_INFO*) pTipInfo;
```

## 매개 변수

`pTipInfo`

[TIP\_INFO](../structure/tip_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 16.9 이상에서 지원됩니다.
