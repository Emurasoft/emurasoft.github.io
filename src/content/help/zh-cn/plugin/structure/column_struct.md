# COLUMN\_STRUCT

用于 [Editor\_GetColumn](../macro/editor_getcolumn) 内联函数 ( [EE\_GET\_COLUMN](../message/ee_get_column) 消息) 或 [Editor\_SetColumn](../macro/editor_setcolumn)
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

指定从零开始的列索引。

`yLineTop`

指定要设置或检索的第一行的逻辑行号，从零开始。

`yLines`

指定要设置或检索的行数。如果为零，则使用从 `yLineTop` 开始的所有行。`yLineTop` + `yLines` 不能大于文档的行数。

`pBuf`

与 Editor\_SetColumn 内联函数 (EE\_SET\_COLUMN 消息) 一起使用时，指定要设置或插入的字符串。字符串可以用在 `pszDelimiter` 中指定的分隔符分隔开。不能指定 NULL。要清除单元格或插入空列，请指定空字符串。与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，此字段必须为 NULL。文本会在 `hGlobalData` 中返回。

`cchBuf`

与 Editor\_SetColumn 内联函数 (EE\_SET\_COLUMN 消息) 一起使用时，不使用此字段。与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，此字段必须为 0。

`pszDelimiter`

与 Editor\_SetColumn 内联函数 (EE\_SET\_COLUMN 消息) 一起使用时，指定用于分隔 `pBuf` 中字符串的分隔符。如果为空，同样的字符串会用于列中的每一个单元格。与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，指定在返回的文本中插入到单元格之间的分隔符。

`flags`

与 Editor\_SetColumn 内联函数 (EE\_SET\_COLUMN 消息) 一起使用时，指定下列值之一。

| 值 | 含义 |
| --- | --- |
| CELL\_AUTO\_QUOTE | 检查字符串是否包含分隔符，换行符或引号，并在必要时转义这些字符并添加引号。 |
| CELL\_DONT\_QUOTE | 不做上述过程。 |
| CELL\_ALWAYS\_QUOTE | 总是添加引号。 |

还可以组合下列值。

| 值 | 含义 |
| --- | --- |
| SET\_COLUMN\_INSERT | 在 `iColumn` 处插入新列，而不是设置现有的列。如果 `iColumn` 不是现有的列，则在末尾添加新列。 |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | 当 `pBuf` 中由 `pszDelimiter` 分隔的字符串多于行数时，忽略多余的字符串。如果未指定此标志，消息会以 E\_INCONSISTENT\_NUM\_OF\_CELLS 失败。支持 Version 23.0 或之后的版本。 |

与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，指定下列值之一。

| 值 | 含义 |
| --- | --- |
| CELL\_INCLUDE\_NONE | 返回的文本不包括加在文本上的双引号或分隔符。 |
| CELL\_INCLUDE\_QUOTES | 返回的文本可以包括加在文本上的双引号，但不包括分隔符。 |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | 返回的文本可以包括加在文本上的双引号以及分隔符。 |

还可以组合下列值。

| 值 | 含义 |
| --- | --- |
| CELL\_DONT\_CHECK\_DELIMITER | 不检查每个单元格是否包含 `pszDelimiter`。如果未指定此标志，则任何单元格包含 `pszDelimiter` 时，消息都会失败。在 Version 26.5.3 及更早的版本中，在快速查看模式下不检查单元格。 |
| USE\_HGLOBAL | 指定在 `hGlobalData` 中返回文本。即使未指定此标志，文本也会在 `hGlobalData` 中返回，但建议指定它。 |

`hGlobalData`

与 Editor\_GetColumn 内联函数 (EE\_GET\_COLUMN 消息) 一起使用时，指定接收新分配的全局内存对象句柄的变量。调用者必须使用 GlobalFree 函数释放此内存对象。

## 版本

支持 EmEditor Professional 16.7 或之后的版本。
