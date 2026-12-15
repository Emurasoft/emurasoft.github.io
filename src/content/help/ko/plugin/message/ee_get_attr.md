# EE\_GET\_ATTR

지정한 위치의 구성과 특성을 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetAttr](../macro/editor_getattr) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_ATTR
wParam = 0;
lParam = (LPARAM) (ATTR_INFO*) pAI;
```

## 매개 변수

`pAI`

[ATTR\_INFO](../structure/attr_info) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 TRUE이고, 실패하면 FALSE입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
