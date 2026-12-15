# EE\_GET\_SEL\_TEXTA

선택한 ANSI 텍스트를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetSelTextA](../macro/editor_getseltexta) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_SEL_TEXTA
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPSTR) szBuffer;
```

## 매개 변수

`nBufferSize`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 바이트 단위로 지정합니다.

`szBuffer`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

`nBufferSize`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(바이트 단위)입니다. `nBufferSize`가 0이 아니면 반환 값은 사용되지 않습니다.
