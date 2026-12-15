# Editor\_SetSelLength

선택 영역의 문자 길이를 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_SEL\_LENGTH](../message/ee_set_sel_length) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLen`

선택 영역의 문자 길이를 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.
