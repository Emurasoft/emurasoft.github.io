# GET\_CELL\_INFO

[Editor\_GetCell](../macro/editor_getcell) 및 [Editor\_SetCell](../macro/editor_setcell) 인라인 함수( [EE\_GET\_CELL](../message/ee_get_cell) 및 [EE\_SET\_CELL](../message/ee_set_cell) 메시지)에서 사용됩니다.

```cpp
typedef struct _GET_CELL_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	int iColumn;
} GET_CELL_INFO;
```

## 필드

`cch`

Editor\_GetCell 인라인 함수 또는 EE\_GET\_CELL 메시지와 함께 사용하는 경우 이 필드는 버퍼([Editor\_GetCell](../macro/editor_getcell)의 szString 매개 변수 또는 [EE\_GET\_CELL](../message/ee_get_cell) 메시지의 lParam)에 복사할 최대 문자 수를 NULL 문자를 포함하여 지정합니다. 0을 지정하면 Editor\_GetCell 매크로 또는 EE\_GET\_CELL 메시지의 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. 단, iColumn 필드가 -1이면 이 값은 무시됩니다. Editor\_SetCell 인라인 함수 또는 EE\_SET\_CELL 메시지와 함께 사용하는 경우에는 이 필드가 사용되지 않습니다.

`flags`

Editor\_GetCell 인라인 함수 또는 EE\_GET\_CELL 메시지와 함께 사용하는 경우 다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| CELL\_INCLUDE\_NONE | 반환된 텍스트에 둘러싼 큰따옴표나 구분 기호가 포함되지 않을 수 있습니다. |
| CELL\_INCLUDE\_QUOTES | 반환된 텍스트에 둘러싼 큰따옴표가 포함될 수 있지만 구분 기호는 포함되지 않습니다. |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | 반환된 텍스트에 둘러싼 큰따옴표와 구분 기호가 포함될 수 있습니다. |

Editor\_SetCell 인라인 함수 또는 EE\_SET\_CELL 메시지와 함께 사용하는 경우 다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| CELL\_AUTO\_QUOTE | 문자열에 구분 기호, 개행 문자 또는 따옴표가 포함되어 있는지 확인하고, 필요하면 해당 문자를 이스케이프하고 따옴표를 추가합니다. |
| CELL\_DONT\_QUOTE | 위의 처리를 하지 않습니다. |
| CELL\_ALWAYS\_QUOTE | 항상 따옴표를 추가합니다. |

`yLine`

가져오거나 설정할 텍스트의 줄 번호를 지정합니다.

`iColumn`

가져오거나 설정할 텍스트의 열 인덱스를 지정합니다.
