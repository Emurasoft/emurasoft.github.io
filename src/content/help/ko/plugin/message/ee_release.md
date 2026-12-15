# EE\_RELEASE

플러그 인의 참조 수를 감소시킵니다. 이 메시지를 명시적으로 보내거나 [Editor\_Release](../macro/editor_release) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_RELEASE
wParam = 0;
lParam = (LPARAM)(HINSTANCE)hInstance;
```

## 매개 변수

`hInstance`

플러그 인의 인스턴스 핸들을 지정합니다.

## 반환 값

반환 값은 감소한 후의 플러그 인 참조 수입니다. 반환 값이 0 이하이면 지정한 플러그 인을 EmEditor에서 안전하게 언로드할 수 있습니다.
