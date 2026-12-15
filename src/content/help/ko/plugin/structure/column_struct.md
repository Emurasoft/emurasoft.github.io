# COLUMN\_STRUCT

[Editor\_GetColumn](../macro/editor_getcolumn) 인라인 함수( [EE\_GET\_COLUMN](../message/ee_get_column) 메시지) 또는 [Editor\_SetColumn](../macro/editor_setcolumn) 인라인 함수( [EE\_SET\_COLUMN](../message/ee_set_column) 메시지)에서 사용됩니다.

```cpp
typedef struct _COLUMN_STRUCT {
	UINT cbSize;
	int iColumn;
	UINT_PTR yLineTop;
	UINT_PTR yLines;
	LPWSTR pBuf;
	UINT_PTR cchBuf;
	LPCWSTR pszDelimiter;
	UINT flags;
	HGLOBAL hGlobalData;
} COLUMN_STRUCT;
```

## 필드

`cbSize`

이 구조체의 크기를 바이트 단위로 지정합니다(sizeof(COLUMN\_STRUCT)).

`iColumn`

열의 인덱스를 지정합니다.

`yLineTop`

설정할 첫 번째 줄의 줄 번호를 지정합니다.

`yLines`

설정할 줄 수의 한도를 지정합니다. 0이면 한도가 지정되지 않습니다.

`pBuf`

Editor\_SetColumn 인라인 함수(EE\_SET\_COLUMN 메시지)와 함께 사용할 때 설정하거나 삽입할 문자열을 지정합니다. 문자열은 `pszDelimiter`에 지정한 구분 기호로 구분할 수 있습니다. Editor\_GetColumn 인라인 함수(EE\_GET\_COLUMN 메시지)와 함께 사용할 때는 문자열을 받을 버퍼를 지정합니다.

`cchBuf`

Editor\_GetColumn 인라인 함수(EE\_GET\_COLUMN 메시지)와 함께 사용할 때 버퍼의 크기를 문자 단위로 지정합니다.

`pszDelimiter`

`pBuf`에 지정한 문자열을 구분할 구분 기호를 지정합니다. 비어 있으면 열의 모든 셀에 같은 문자열이 사용됩니다.

`flags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| CELL\_AUTO\_QUOTE | 문자열에 구분 기호, 개행 문자 또는 따옴표가 포함되어 있는지 확인하고, 필요하면 해당 문자를 이스케이프하고 따옴표를 추가합니다. |
| CELL\_DONT\_QUOTE | 위의 처리를 하지 않습니다. |
| CELL\_ALWAYS\_QUOTE | 항상 따옴표를 추가합니다. |
| USE\_HGLOBAL | Editor\_GetColumn 인라인 함수(EE\_GET\_COLUMN 메시지)와 함께 사용할 때 hGlobalData에 새로 할당된 전역 메모리를 채우도록 지정합니다. 이 플래그를 사용하면 pBuf 및 cchBuf 필드는 0이어야 합니다. |

Editor\_SetColumn 인라인 함수(EE\_SET\_COLUMN 메시지)와 함께 사용할 때는 다음 값도 조합할 수 있습니다.

|     |     |
| --- | --- |
| SET\_COLUMN\_INSERT | 기존 열을 설정하는 대신 `iColumn` 위치에 새 열을 삽입합니다. `iColumn`이 기존 열이 아니면 새 열은 끝에 추가됩니다. |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | `pBuf`에 `pszDelimiter`로 구분된 문자열이 줄 수보다 많으면 남는 문자열을 무시합니다. 이 플래그를 지정하지 않으면 메시지는 E\_INCONSISTENT\_NUM\_OF\_CELLS로 실패합니다. |

`hGlobalData`

Editor\_GetColumn 인라인 함수(EE\_GET\_COLUMN 메시지)와 함께 사용할 때 새로 할당된 전역 메모리 개체의 핸들을 받을 변수를 지정합니다. 호출자는 GlobalFree 함수를 사용하여 이 메모리 개체를 해제해야 합니다.
