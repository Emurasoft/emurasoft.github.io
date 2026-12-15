# Editor\_GetSelTextA

선택한 ANSI 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_TEXTA](../message/ee_get_sel_texta) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetSelTextA( HWND hwnd, UINT_PTR nBufferSize, LPSTR szBuffer );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufferSize`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 바이트 단위로 지정합니다.

`szBuffer`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

`nBufferSize`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(바이트 단위)입니다. `nBufferSize`가 0이 아니면 반환 값은 사용되지 않습니다.
