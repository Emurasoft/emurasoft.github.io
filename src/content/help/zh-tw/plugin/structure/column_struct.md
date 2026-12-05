# COLUMN\_STRUCT

用於 [Editor\_SetColumn](../macro/editor_setcolumn)
內嵌函式 ( [EE\_SET\_COLUMN](../message/ee_set_column) 消息) 中。

```cpp
typedef struct _COLUMN_STRUCT {
	UINT cbSize;
	int iColumn;
	UINT_PTR yLineTop;
	UINT_PTR yLines;
	LPWSTR pBuf UINT_PTR cchBuf;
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

指定要設置或插入的字串。字串可以用在 strDelimiter 中指定的分隔符分隔開。

`cchBuf`

不使用。

`pszDelimiter`

指定用於 `pBuf` 中分隔字串的分隔符。如果空著或省略該參數，同樣的字串會用於列中的每一個儲存格上。

`flags`

指定下列值之一。

|     |     |
| --- | --- |
| AUTO\_QUOTE | 檢查字串是否包含分隔符，換行符或引號，并在必要時跳過這些字元并添加引號。 |
| DONT\_QUOTE | 不做上述過程。 |
| ALWAYS\_QUOTE | 總是添加引號。 |
