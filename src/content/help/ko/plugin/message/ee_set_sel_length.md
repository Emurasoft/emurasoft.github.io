# EE\_SET\_SEL\_LENGTH

선택 영역의 문자 길이를 변경합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetSelLength](../macro/editor_setsellength) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_SEL_LENGTH
wParam = (WPARAM) (UINT_PTR) nLen;
lParam = 0;
```

## 매개 변수

`nLen`

선택 영역의 문자 길이를 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.
