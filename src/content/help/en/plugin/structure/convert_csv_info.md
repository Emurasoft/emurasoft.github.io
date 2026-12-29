# CONVERT\_CSV\_INFO

Used by
[EE\_CONVERT\_CSV](../message/ee_convert_csv) message.

```cpp
typedef struct _CONVERT_CSV_INFO {
	UINT cbSize;
	int iDestMode;
	UINT nFlags;
	int nSepCount;
	const int* pcxSepWidths;
} CONVERT_CSV_INFO;
```

## Fields

`cbSize`

Specifies sizeof( CONVERT\_CSV\_INFO ).

`iDestMode`

Specifies the index of the CSV format you want to convert the current document to. 0 means fixed-width columns format (non-CSV). 1 means the first defined format in the **CSV Formats** page of the **Customize** dialog box (Comma-separated by default).

`nFlags`

You can specify a combination of the following values.

| Value | Meaning |
| --- | --- |
| CSV\_HALF\_WIDTH | Assumes all half-width characters to improve the speed. |
| CSV\_DISCARD\_UNDO | Discards undo information to improve the speed. |
| CSV\_TRUNCATE\_UNFIT | Truncates strings if the string length exceeds the column width. Supported on Version 23.0 or later. |
| CSV\_PROMPT\_INVALID | Warns if invalid format detected. Supported on Version 23.0 or later. |

`nSepCount`

If the current document is a non-CSV document, and if you want to convert the current document of fixed-width columns to a CSV document, this parameter specifies the number of separators, and it must be equal to the size of the array specified in the `pcxSepWidths` parameter. This parameter is ignored if the current document is a CSV document.

`pcxSepWidths`

Specifies the array of integers representing the widths between separators if the `nSepCount` parameter is non-zero.

## Version

Supported on Version 19.8 or later.
