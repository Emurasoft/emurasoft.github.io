# EE\_GET\_TEXTW

문서의 텍스트를 가져옵니다. 문서에 `0x7fffffff`개를 넘는 UTF-16 코드 단위가 있으면 텍스트는 그 길이로 잘립니다. 빠른 보기 모드에서는 이러한 문서의 텍스트를 가져오지 않으며, 반환 값은 0입니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetTextW](../macro/editor_gettextw) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 매개 변수

`nBufferSize`

종료 null 문자의 공간을 포함한 버퍼의 용량(`WCHAR` 요소 단위)입니다.

`szBuffer`

문서의 텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

`nBufferSize`가 0이면 종료 null 문자를 포함하여 필요한 버퍼 크기를 `WCHAR` 요소 단위로 반환합니다. 문서에 `0x7fffffff`개를 넘는 UTF-16 코드 단위가 있으면 반환 값은 `0x80000000`입니다(빠른 보기 모드에서는 0).

`nBufferSize`가 0이 아니면 버퍼에 복사된 `WCHAR` 요소의 수를 반환합니다. 이 수에는 종료 null 문자가 포함되지만, 빠른 보기에서는 포함되지 않습니다. 복사된 텍스트는 항상 null 문자로 끝나므로 길이를 구하려면 `wcslen()`을 사용하십시오. 버퍼가 너무 작으면 텍스트가 잘립니다. 버전 26.5.3 이하에서는 이 경우 빠른 보기 모드를 제외하고 반환 값이 0이며 텍스트가 완전하지 않습니다.

오류가 발생하거나, 문서를 열거나 저장하는 중이거나, CSV 유효성 검사가 실행 중이면 0을 반환합니다.

## 버전

EmEditor Professional 버전 26.2.7 이상에서 지원됩니다.
