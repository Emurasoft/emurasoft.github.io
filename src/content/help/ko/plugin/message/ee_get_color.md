# EE\_GET\_COLOR

지정한 부분의 텍스트 색, 배경색 및 스타일을 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetColor](../macro/editor_getcolor) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_COLOR
wParam = 0;
lParam = (LPARAM) (GET_COLOR_INFO*) pGetColorInfo;
```

## 매개 변수

`pGetColorInfo`

[GET\_COLOR\_INFO](../structure/get_color_info) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 TRUE이고, 실패하면 FALSE입니다.

## 버전

버전 14.4 이상에서 지원됩니다.
