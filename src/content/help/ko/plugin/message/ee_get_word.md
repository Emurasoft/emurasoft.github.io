# EE\_GET\_WORD

커서 위치의 단어를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetWord](../macro/editor_getword) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_WORD
wParam = (WPARAM) (UINT) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 매개 변수

`nBufferSize`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 문자 단위로 지정합니다.

`szBuffer`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(종료 NULL 문자를 포함한 문자 단위)입니다. `nBufferSize`가 이 크기보다 작으면 버퍼는 단어 전체를 받지 못하며, 비어 있을 수 있습니다. 버전 26.5.3 이하에서는 빠른 보기 모드에서 텍스트가 선택되어 있으면 단어 대신 선택한 텍스트를 가져옵니다.

## 버전

EmEditor 버전 10.00 이상에서 지원됩니다.
