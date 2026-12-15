# Editor\_GetMargin

여백 크기를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_MARGIN](../message/ee_get_margin) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetMargin( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

현재 선택된 여백 크기를 반환합니다. 일반 줄의 여백 크기와 인용 줄의 여백 크기가 다르면 더 큰 여백이 반환됩니다. 창 크기로 줄 바꿈하는 경우 반환 값은 현재 창 크기에 따라 달라집니다.
