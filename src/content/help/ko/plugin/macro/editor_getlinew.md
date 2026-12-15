# Editor\_GetLineW

지정한 줄의 유니코드 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_LINEW](../message/ee_get_linew) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf )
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
| FLAG\_GET\_CRLF\_BYTE | `byteCrLf` 필드에 개행 문자를 나타내는 플래그를 채우도록 지시합니다. FLAG\_LOGICAL도 지정해야 합니다. |

이 매개 변수의 상위 워드는 대상 문서의 인덱스입니다. flags의 상위 워드에는 1부터 시작하는 인덱스를 지정해야 합니다. flags의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다.

`byteCrLf`

지정한 줄의 개행 문자를 나타내는 플래그를 받습니다. 이 필드는 `flags` 매개 변수에 FLAG\_LOGICAL과 FLAG\_GET\_CRLF\_BYTE를 모두 지정한 경우에만 사용됩니다. 다음 값 중 하나가 됩니다.

|     |     |
| --- | --- |
| 0 | CR+LF 또는 파일의 끝. |
| FLAG\_CR\_ONLY | CR만. |
| FLAG\_LF\_ONLY | LF만. |

## 반환 값

`cchBuf`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. `cchBuf`가 0이 아니면 반환 값은 사용되지 않습니다.
