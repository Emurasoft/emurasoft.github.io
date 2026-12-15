# GET\_LINE\_INFO

[Editor\_GetLineA](../macro/editor_getlinea) 및 [Editor\_GetLineW](../macro/editor_getlinew) 인라인 함수( [EE\_GET\_LINEA](../message/ee_get_linea) 및 [EE\_GET\_LINEW](../message/ee_get_linew) 메시지)에서 사용됩니다.

```cpp
typedef struct _GET_LINE_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	BYTE byteCrLf;
	HEEDOC hDoc;
} GET_LINE_INFO;
```

## 필드

`cch`

버퍼([Editor\_GetLine](../macro/editor_getlinea) 매크로의 szString 매개 변수 또는 [EE\_GET\_LINE](../message/ee_get_linea) 메시지의 lParam)에 복사할 최대 문자 수를 NULL 문자를 포함하여 지정합니다. 0을 지정하면 Editor\_GetLine 매크로 또는 EE\_GET\_LINE 메시지의 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다.

`flags`

이 매개 변수의 하위 워드는 다음 값의 조합입니다.

|     |     |
| --- | --- |
| FLAG\_LOGICAL | `yLine` 필드를 논리 좌표로 지정합니다. |
| FLAG\_WITH\_CRLF | 텍스트에 줄 바꿈 코드를 추가합니다. |
| FLAG\_GET\_CRLF\_BYTE | `byteCrLf` 필드에 개행 문자를 나타내는 플래그를 채우도록 지시합니다. FLAG\_LOGICAL도 지정해야 합니다. |

이 매개 변수의 상위 워드는 대상 문서의 인덱스입니다. flags의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. flags의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다. flags의 상위 워드에 USE\_HDOC를 지정하면 `hDoc` 필드가 대상 문서의 핸들을 지정합니다.

`yLine`

가져올 텍스트의 줄 번호를 지정합니다.

`byteCrLf`

지정한 줄의 개행 문자를 나타내는 플래그를 받습니다. 이 필드는 `flags` 필드에 FLAG\_LOGICAL과 FLAG\_GET\_CRLF\_BYTE가 모두 지정된 경우에만 사용됩니다. 다음 값 중 하나가 됩니다.

|     |     |
| --- | --- |
| 0 | CR+LF 또는 파일의 끝. |
| FLAG\_CR\_ONLY | CR만. |
| FLAG\_LF\_ONLY | LF만. |
| FLAG\_COL\_CONT | 개행 문자가 없습니다. 이 줄은 다음 줄로 이어지는 매우 긴 줄입니다. |

`hDoc`

대상 문서의 핸들을 지정합니다. 이 필드는 `flags` 필드의 상위 워드에 USE\_HDOC가 지정된 경우에만 사용됩니다.
