# COLUMN\_STRUCT

用於 [Editor\_GetColumn](../macro/editor_getcolumn)
內嵌函式 ( [EE\_GET\_COLUMN](../message/ee_get_column) 訊息) 或 [Editor\_SetColumn](../macro/editor_setcolumn)
內嵌函式 ( [EE\_SET\_COLUMN](../message/ee_set_column) 訊息) 中。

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

指定此結構的大小 (以位元組為單位)，sizeof(COLUMN\_STRUCT)。

`iColumn`

指定從零開始的欄索引。

`yLineTop`

指定要設定或檢索的第一行的邏輯行號，從零開始。

`yLines`

指定要設定或檢索的行數。如果為零，則使用從 `yLineTop` 開始的所有行。`yLineTop` + `yLines` 不能大於文件的行數。

`pBuf`

與 Editor\_SetColumn 內嵌函式 (EE\_SET\_COLUMN 訊息) 一起使用時，指定要設定或插入的字串。字串可以用在 `pszDelimiter` 中指定的分隔符分隔開。不能指定 NULL。若要清除儲存格或插入空欄，請指定空字串。與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 訊息) 一起使用時，此欄位必須為 NULL。文字會在 `hGlobalData` 中返回。

`cchBuf`

與 Editor\_SetColumn 內嵌函式 (EE\_SET\_COLUMN 訊息) 一起使用時，不使用此欄位。與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 訊息) 一起使用時，此欄位必須為 0。

`pszDelimiter`

與 Editor\_SetColumn 內嵌函式 (EE\_SET\_COLUMN 訊息) 一起使用時，指定用於分隔 `pBuf` 中字串的分隔符。如果為空，同樣的字串會用於欄中的每一個儲存格。與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 訊息) 一起使用時，指定在返回的文字中插入到儲存格之間的分隔符。

`flags`

與 Editor\_SetColumn 內嵌函式 (EE\_SET\_COLUMN 訊息) 一起使用時，指定下列值之一。

| 值 | 含義 |
| --- | --- |
| CELL\_AUTO\_QUOTE | 檢查字串是否包含分隔符，換行符或引號，並在必要時逸出這些字元並新增引號。 |
| CELL\_DONT\_QUOTE | 不做上述過程。 |
| CELL\_ALWAYS\_QUOTE | 總是新增引號。 |

還可以組合下列值。

| 值 | 含義 |
| --- | --- |
| SET\_COLUMN\_INSERT | 在 `iColumn` 插入新的欄，而不是設定現有的欄。如果 `iColumn` 不是現有的欄，新的欄會被新增到末尾。 |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | 當 `pBuf` 中以 `pszDelimiter` 分隔的字串比行數多時，忽略多出的字串。如果沒有指定此旗標，訊息會以 E\_INCONSISTENT\_NUM\_OF\_CELLS 失敗。支援 23.0 或之後的版本。 |

與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 訊息) 一起使用時，指定下列值之一。

| 值 | 含義 |
| --- | --- |
| CELL\_INCLUDE\_NONE | 返回的文字不包括加在文字上的雙引號或分隔符。 |
| CELL\_INCLUDE\_QUOTES | 返回的文字可以包括加在文字上的雙引號，但不包括分隔符。 |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | 返回的文字可以包括加在文字上的雙引號以及分隔符。 |

還可以組合下列值。

| 值 | 含義 |
| --- | --- |
| CELL\_DONT\_CHECK\_DELIMITER | 不檢查每個儲存格是否包含 `pszDelimiter`。如果未指定此旗標，則任何儲存格包含 `pszDelimiter` 時，訊息都會失敗。在 26.5.3 和更早的版本中，在快速檢視模式中不會檢查儲存格。 |
| USE\_HGLOBAL | 指定在 `hGlobalData` 中返回文字。即使未指定此旗標，文字也會在 `hGlobalData` 中返回，但建議指定它。 |

`hGlobalData`

指定一個變數，與 Editor\_GetColumn 內嵌函式 (EE\_GET\_COLUMN 訊息) 一起使用時，接收新配置的全域記憶體物件的控制代碼。呼叫者必須用 GlobalFree 函式釋放這個記憶體物件。

## 版本

支援 EmEditor Professional 16.7 或之後的版本。
