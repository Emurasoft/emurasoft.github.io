# COLUMN\_STRUCT

用於 [Editor\_GetColumn](../macro/editor_getcolumn)
內嵌函式 ( [EE\_GET\_COLUMN](../message/ee_get_column) 消息) 或 [Editor\_SetColumn](../macro/editor_setcolumn)
內嵌函式 ( [EE\_SET\_COLUMN](../message/ee_set_column) 消息) 中。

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

## 欄位

`cbSize`

指定此結構的大小 (以字節為單位)，sizeof(COLUMN\_STRUCT)。

`iColumn`

指定列的索引。

`yLineTop`

指定要設置的第一行的行號。

`yLines`

限制要設置的行數。如果為零，則不指定限制。

`pBuf`

與 Editor\_SetColumn 內嵌函式 (EE\_SET\_COLUMN 消息) 一起使用時，指定要設置或插入的字串。字串可以用在 `pszDelimiter` 中指定的分隔符分隔開。與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 消息) 一起使用時，也指定接收字串的緩衝區。

`cchBuf`

與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 消息) 一起使用時，以字元為單位指定緩衝區的大小。

`pszDelimiter`

指定用於 `pBuf` 中分隔字串的分隔符。如果空著或省略該參數，同樣的字串會用於列中的每一個儲存格上。

`flags`

指定下列值之一。

|     |     |
| --- | --- |
| CELL\_AUTO\_QUOTE | 檢查字串是否包含分隔符，換行符或引號，并在必要時跳過這些字元并添加引號。 |
| CELL\_DONT\_QUOTE | 不做上述過程。 |
| CELL\_ALWAYS\_QUOTE | 總是添加引號。 |
| USE\_HGLOBAL | 指定與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 消息) 一起使用時，以新配置的全域記憶體填入 hGlobalData。使用此旗標時，pBuf 和 cchBuf 欄位必須為 0。 |

與 Editor\_SetColumn 內嵌函式 (EE\_SET\_COLUMN 消息) 一起使用時，還可以組合下列值。

|     |     |
| --- | --- |
| SET\_COLUMN\_INSERT | 在 `iColumn` 插入新的列，而不是設置現有的列。如果 `iColumn` 不是現有的列，新的列會被添加到末尾。 |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | 當 `pBuf` 中以 `pszDelimiter` 分隔的字串比行數多時，忽略多出的字串。如果沒有指定此旗標，消息會以 E\_INCONSISTENT\_NUM\_OF\_CELLS 失敗。 |

`hGlobalData`

指定一個變數，與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 消息) 一起使用時，接收新配置的全域記憶體物件的控制代碼。呼叫者必須用 GlobalFree 函數釋放這個記憶體物件。
