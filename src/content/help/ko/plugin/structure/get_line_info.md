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

텍스트를 받을 버퍼의 크기를 종료 NULL 문자를 포함하여 지정합니다. 크기의 단위는 [Editor\_GetLineA](../macro/editor_getlinea) 인라인 함수( [EE\_GET\_LINEA](../message/ee_get_linea) 메시지)에서는 바이트이고, [Editor\_GetLineW](../macro/editor_getlinew) 인라인 함수( [EE\_GET\_LINEW](../message/ee_get_linew) 메시지)에서는 문자입니다. 0을 지정하면 반환 값은 버퍼에 필요한 크기(같은 단위)입니다.

`flags`

이 매개 변수의 하위 워드는 다음 값의 조합입니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_LOGICAL | `yLine` 필드를 논리 좌표로 지정합니다. |
| FLAG\_WITH\_CRLF | 줄의 개행 코드를 텍스트에 추가합니다. 버전 26.5.3 이하에서는 FLAG\_LOGICAL을 지정하지 않으면 문서의 마지막 줄에도 CR+LF가 추가됩니다. |
| FLAG\_GET\_CRLF\_BYTE | `byteCrLf` 필드에 개행 문자를 나타내는 플래그를 채우도록 지시합니다. FLAG\_LOGICAL도 지정해야 합니다. 버전 10.00 이상에서 지원됩니다. |

이 매개 변수의 상위 워드는 대상 문서가 있는 탭의 인덱스입니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. flags의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. flags의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다. flags의 상위 워드에 USE\_HDOC를 지정하면 `hDoc` 필드가 대상 문서의 핸들을 지정합니다.

`yLine`

가져올 텍스트의 0부터 시작하는 줄 번호를 지정합니다. 줄은 존재해야 합니다. 먼저 줄 번호를 [Editor\_GetLines](../macro/editor_getlines)의 반환 값과 비교하십시오. 줄을 가져오는 함수의 반환 값으로는 줄이 존재하지 않는다는 것을 알 수 없는 경우가 있습니다.

`byteCrLf`

지정한 줄의 개행 문자를 나타내는 플래그를 받습니다. 이 필드는 `flags` 필드에 FLAG\_LOGICAL과 FLAG\_GET\_CRLF\_BYTE가 모두 지정된 경우에만 사용됩니다. 다음 값 중 하나가 됩니다.

| 값 | 의미 |
| --- | --- |
| 0 | CR+LF 또는 파일의 끝. |
| FLAG\_CR\_ONLY | CR만. |
| FLAG\_LF\_ONLY | LF만. |
| FLAG\_COL\_CONT | 개행 문자가 없습니다. 이 줄은 다음 줄로 이어지는 매우 긴 줄입니다. 버전 20.5 이상에서 지원됩니다. |

`hDoc`

대상 문서의 핸들을 지정합니다. 이 필드는 `flags` 필드의 상위 워드에 USE\_HDOC가 지정된 경우에만 사용됩니다.
