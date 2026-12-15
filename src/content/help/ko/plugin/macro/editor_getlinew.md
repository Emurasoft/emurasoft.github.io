# Editor\_GetLineW

지정한 줄의 유니코드 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_LINEW](../message/ee_get_linew) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pGetLineInfo`

[GET\_LINE\_INFO](../structure/get_line_info) 구조체에 대한 포인터입니다.

`szString`

텍스트를 받을 버퍼에 대한 포인터입니다.

`hDoc`

대상 문서의 핸들을 지정합니다.

`yLine`

가져올 텍스트의 줄 번호를 지정합니다.

`pBuf`

텍스트를 받을 버퍼에 대한 포인터입니다.

`cchBuf`

`pBuf` 매개 변수로 지정한 버퍼에 복사할 최대 문자 수를 지정합니다. 0을 지정하면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다.

`flags`

이 매개 변수의 하위 워드는 다음 값의 조합입니다.

|     |     |
| --- | --- |
| FLAG\_LOGICAL | `yLine` 필드를 논리 좌표로 지정합니다. |
| FLAG\_WITH\_CRLF | 텍스트에 줄 바꿈 코드를 추가합니다. |

이 매개 변수의 상위 워드는 무시됩니다. 대상 문서는 `hDoc` 매개 변수로 지정합니다.

`byteCrLf`

이 매개 변수는 사용되지 않습니다. 값으로 전달되므로 이 오버로드로는 줄의 개행 문자를 가져올 수 없습니다. 개행 문자를 가져오려면 [GET\_LINE\_INFO](../structure/get_line_info) 구조체를 사용하는 오버로드를 사용하고, 그 `flags` 멤버에 FLAG\_LOGICAL과 FLAG\_GET\_CRLF\_BYTE를 지정하십시오.

## 반환 값

`cchBuf`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. `cchBuf`가 0이 아니면 반환 값은 사용되지 않습니다.
