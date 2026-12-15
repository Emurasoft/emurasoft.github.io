# EE\_GET\_OUTPUT\_STRING

출력 모음의 텍스트를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetOutputString](../macro/editor_getoutputstring) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_OUTPUT_STRING
wParam = (WPARAM) (UINT) cchBuf;
lParam = (LPARAM) (LPWSTR) pBuf;
```

## 매개 변수

`cchBuf`

종료 NULL 문자를 포함한 버퍼의 크기를 문자 단위로 지정합니다.

`pBuf`

텍스트를 받을 버퍼에 대한 포인터를 지정합니다.

## 반환 값

`cchBuf`가 0이거나 `pBuf`가 NULL이면 반환 값은 텍스트를 받는 데 필요한 버퍼의 크기(종료 NULL 문자를 포함한 문자 수)입니다. 그렇지 않으면 반환 값은 복사된 문자 수(종료 NULL 문자 포함)입니다. 출력 모음이 만들어지지 않았으면 반환 값은 0입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
