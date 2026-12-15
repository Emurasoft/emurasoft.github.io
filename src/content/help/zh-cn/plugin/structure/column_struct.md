# COLUMN\_STRUCT

用于 [Editor\_SetColumn](../macro/editor_setcolumn)
内联函数 ( [EE\_SET\_COLUMN](../message/ee_set_column) 消息) 中。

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

## 字段

`cbSize`

指定此结构的大小 (以字节为单位)，sizeof(COLUMN\_STRUCT)。

`iColumn`

指定列的索引。

`yLineTop`

指定要设置的第一行的行号。

`yLines`

限制要设置的行数。如果为零，则不指定限制。

`pBuf`

与 Editor\_SetColumn 内联函数 (EE\_SET\_COLUMN 消息) 一起使用时，指定要设置或插入的字符串。字符串可以用在 `pszDelimiter` 中指定的分隔符分隔开。与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，指定接收字符串的缓冲区。

`cchBuf`

与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，指定以字符为单位的缓冲区大小。

`pszDelimiter`

指定用于 `pBuf` 中分隔字符串的分隔符。如果空着或省略该参数，同样的字符串会用于列中的每一个单元格上。

`flags`

指定下列值之一。

|     |     |
| --- | --- |
| CELL\_AUTO\_QUOTE | 检查字符串是否包含分隔符，换行符或引号，并在必要时跳过这些字符并添加引号。 |
| CELL\_DONT\_QUOTE | 不做上述过程。 |
| CELL\_ALWAYS\_QUOTE | 总是添加引号。 |
| USE\_HGLOBAL | 指定与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，hGlobalData 会被新分配的全局内存填充。使用此标志时，pBuf 和 cchBuf 字段必须为 0。 |

与 Editor\_SetColumn 内联函数 (EE\_SET\_COLUMN 消息) 一起使用时，还可以组合下列值。

|     |     |
| --- | --- |
| SET\_COLUMN\_INSERT | 在 `iColumn` 处插入新列，而不是设置现有的列。如果 `iColumn` 不是现有的列，则在末尾添加新列。 |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | 当 `pBuf` 中由 `pszDelimiter` 分隔的字符串多于行数时，忽略多余的字符串。如果未指定此标志，消息会以 E\_INCONSISTENT\_NUM\_OF\_CELLS 失败。 |

`hGlobalData`

与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，指定接收新分配的全局内存对象句柄的变量。调用者必须使用 GlobalFree 函数释放此内存对象。
