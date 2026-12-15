# Editor\_GetWord

커서 위치의 단어를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_WORD](../message/ee_get_word) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufferSize`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 문자 단위로 지정합니다.

`szBuffer`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

`nBufferSize`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. `nBufferSize`가 0이 아니면 반환 값은 사용되지 않습니다.

## 버전

EmEditor 버전 10.00 이상에서 지원됩니다.
