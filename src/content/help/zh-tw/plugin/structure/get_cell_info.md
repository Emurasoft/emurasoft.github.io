# GET\_CELL\_INFO

用於 [Editor\_GetCell](../macro/editor_getcell) 和 [Editor\_SetCell](../macro/editor_setcell)
內嵌函式 ( [EE\_GET\_CELL](../message/ee_get_cell) 和 [EE\_SET\_CELL](../message/ee_set_cell) 訊息) 中。

```cpp
typedef struct _GET_CELL_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	int iColumn;
} GET_CELL_INFO;
```

## 欄位

`cch`

與 [Editor\_GetCell](../macro/editor_getcell) 內嵌函式 ( [EE\_GET\_CELL](../message/ee_get_cell) 訊息) 一起使用時，此欄位指定緩衝區 (`szString`) 的大小，以字元為單位，包括終止空字元。如果指定為零，則不複製文字。無論此欄位是否為零，返回值都是能接收文字的緩衝區所需的大小，以字元為單位。如果 `iColumn` 欄位為 -1，則忽略此欄位。與 [Editor\_SetCell](../macro/editor_setcell) 內嵌函式 ( [EE\_SET\_CELL](../message/ee_set_cell) 訊息) 一起使用時，不使用此欄位。

`flags`

與 Editor\_GetCell 內嵌函式 (EE\_GET\_CELL 訊息) 一起使用時，指定下列值之一。

| 值 | 含義 |
| --- | --- |
| CELL\_INCLUDE\_NONE | 返回的文字不包括加在文字上的雙引號或分隔符。 |
| CELL\_INCLUDE\_QUOTES | 返回的文字可以包括加在文字上的雙引號，但不包括分隔符。 |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | 返回的文字可以包括加在文字上的雙引號以及分隔符。 |

如果用 Editor\_SetCell 內嵌函式或 EE\_SET\_CELL 訊息，指定下列值之一。

| 值 | 含義 |
| --- | --- |
| CELL\_AUTO\_QUOTE | 檢視字串是否包含分隔符，換行符，或引號，並在必要時逸出這些字元並新增引號。 |
| CELL\_DONT\_QUOTE | 不做上述過程。 |
| CELL\_ALWAYS\_QUOTE | 總是新增引號。 |

`yLine`

指定要檢索或設定的儲存格的邏輯行號，從零開始。

`iColumn`

指定要檢索或設定的欄的索引，從零開始。如果與 Editor\_GetCell 內嵌函式 (EE\_GET\_CELL 訊息) 一起使用時指定 -1，返回值是欄數；如果文件不在 CSV 模式下，則為 0。

## 版本

支援 EmEditor Professional 14.7 或之後的版本。
