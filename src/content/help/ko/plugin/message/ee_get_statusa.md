# EE\_GET\_STATUSA

상태 표시줄에 마지막으로 표시된 메시지를 ANSI 문자열로 가져옵니다. EmEditor가 파일을 연 후 표시하는 파일의 크기와 줄 수는 가져오지 않습니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetStatusA 인라인 함수](../macro/editor_getstatusa)를 사용할 수 있습니다.

```cpp
EE_GET_STATUSA
wParam = nBufLen;
lParam = (LPARAM) (LPSTR) szMessage;
```

## 매개 변수

`nBufLen`

종료 null 문자를 포함하여 문자열을 받을 버퍼의 크기를 바이트 단위로 지정합니다. `szMessage`가 NULL이면 0을 지정해야 합니다. 버퍼 크기가 충분하지 않으면 반환 값은 0이며, 버퍼의 내용은 유효하지 않습니다.

`szMessage`

문자열을 받을 버퍼를 지정합니다. NULL을 지정하면 문자열을 받기에 충분한 버퍼의 크기를 반환합니다.

## 반환 값

`szMessage`가 NULL이면 종료 null 문자를 포함하여 문자열을 받기에 충분한 버퍼의 크기를 바이트 단위로 반환합니다. 그렇지 않으면 종료 null 문자를 포함하여 복사된 바이트 수를 반환하며, 버퍼 크기가 충분하지 않으면 0을 반환합니다.
