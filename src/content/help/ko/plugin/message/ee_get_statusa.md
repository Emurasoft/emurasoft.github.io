# EE\_GET\_STATUSA

상태 표시줄에 표시된 ANSI 텍스트를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetStatusA 인라인 함수](../macro/editor_getstatusa)를 사용할 수 있습니다.

```cpp
EE_GET_STATUSA
wParam = nBufLen;
lParam = (LPARAM) (LPSTR) szMessage;
```

## 매개 변수

`nBufLen`

종료 null 문자를 포함하여 문자열을 받을 버퍼의 크기를 문자 단위로 지정합니다. `szMessage`가 NULL이면 0을 지정할 수 있습니다. 버퍼 크기가 충분하지 않으면 `szMessage`는 문자열을 받지 않습니다.

`szMessage`

문자열을 받을 버퍼를 지정합니다. NULL을 지정하면 문자열을 받기에 충분한 버퍼의 크기를 반환합니다.

## 반환 값

현재 플래그가 EmEditor의 변경 내용을 다시 그리도록 허용하면 TRUE를 반환합니다. 그렇지 않으면 FALSE를 반환합니다.
