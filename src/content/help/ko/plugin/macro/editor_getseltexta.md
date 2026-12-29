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

텍스트를 받을 버퍼에 대한 포인터입니다. 텍스트는 문서의 인코딩에 해당하는 ANSI 코드 페이지를 사용하여 변환되며, 인코딩이 유니코드(UTF-8 포함)이면 시스템 ANSI 코드 페이지를 사용하여 변환됩니다. 코드 페이지에 없는 문자는 손실됩니다. 모든 문자를 가져오려면 유니코드 버전을 사용하십시오.

## 반환 값

`nBufferSize`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(바이트 단위)입니다. `nBufferSize`가 0이 아니면 반환 값은 사용되지 않습니다.

선택한 텍스트가 없으면 필요한 크기는 0입니다. 버퍼는 텍스트 전체가 들어갈 만큼 커야 합니다. 그렇지 않으면 빈 문자열을 받을 수 있습니다.
