# Editor\_GetTextW

문서의 텍스트를 가져옵니다. 문서에 `0x7fffffff`개를 넘는 UTF-16 코드 단위가 있으면 텍스트는 그 길이로 잘립니다. 이 인라인 함수를 사용하거나 [EE\_GET\_TEXTW](../message/ee_get_textw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufferSize`

종료 null 문자의 공간을 포함한 버퍼의 용량(`WCHAR` 요소 단위)입니다.

`szBuffer`

문서의 텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

`nBufferSize`가 0이면 종료 null 문자를 포함하여 필요한 버퍼 크기를 `WCHAR` 요소 단위로 반환합니다. 문서에 `0x7fffffff`개를 넘는 UTF-16 코드 단위가 있으면 반환 값은 `0x80000000`입니다.

`nBufferSize`가 0이 아니면 버퍼에 복사된 `WCHAR` 요소의 수를 종료 null 문자를 제외하고 반환합니다.

오류가 발생하거나, 문서를 열거나 저장하는 중이거나, CSV 유효성 검사가 실행 중이면 0을 반환합니다.
