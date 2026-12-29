# EE\_GET\_STATUSW

상태 표시줄에 마지막으로 표시된 메시지를 유니코드 문자열로 가져옵니다. EmEditor가 파일을 연 후 표시하는 파일의 크기와 줄 수는 가져오지 않습니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetStatusW](../macro/editor_getstatusw) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_STATUSW
wParam = nBufSize;
lParam = (LPARAM) (LPWSTR) szStatus;
```

## 매개 변수

`nBufSize`

종료 null 문자를 포함하여 문자열을 받을 버퍼의 크기를 문자 단위로 지정합니다. `szStatus`가 NULL이면 0을 지정할 수 있습니다. 버퍼 크기가 충분하지 않으면 `szStatus`는 문자열을 받지 않습니다.

`szStatus`

문자열을 받을 버퍼를 지정합니다. NULL을 지정하면 문자열을 받기에 충분한 버퍼의 크기를 반환합니다.

## 반환 값

종료 null 문자를 포함하여 문자열을 받기에 충분한 버퍼의 크기를 문자 단위로 반환합니다. 상태 표시줄이 숨겨져 있으면 반환 값은 0입니다.
