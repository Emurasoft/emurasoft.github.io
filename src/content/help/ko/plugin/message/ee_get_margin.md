# EE\_GET\_MARGIN

여백 크기를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetMargin](../macro/editor_getmargin) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_MARGIN
wParam = 0;
lParam = 0;
```

## 매개 변수

없음.

## 반환 값

현재 선택된 여백 크기를 반환합니다. 일반 줄의 여백 크기와 인용 줄의 여백 크기가 다르면 더 큰 여백이 반환됩니다. 창 크기로 줄 바꿈하는 경우 반환 값은 현재 창 크기에 따라 달라집니다.
