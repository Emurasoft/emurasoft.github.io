# EE\_GET\_REF

지정한 플러그 인의 참조 수를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetRef](../macro/editor_getref) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_REF
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 매개 변수

`atom`

지정한 플러그 인 파일 이름의 아톰을 지정합니다.

## 반환 값

반환 값은 지정한 플러그 인의 참조 수입니다. 반환 값이 0 이하이면 지정한 플러그 인을 EmEditor에서 안전하게 언로드할 수 있습니다.
