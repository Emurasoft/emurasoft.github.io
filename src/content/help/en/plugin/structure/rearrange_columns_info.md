# REARRANGE\_COLUMNS\_INFO

Used by
[EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) message.

```cpp
typedef struct _REARRANGE_COLUMNS_INFO {
	UINT cbSize;
	UINT nColumnArraySize;
	const int* piColumn;
} REARRANGE_COLUMNS_INFO;
```

## Fields

`cbSize`

Specifies sizeof( REARRANGE\_COLUMNS\_INFO ).

`nColumnArraySize`

Specifies the number of columns specified in the `piColumn` field.

`piColumn`

Specifies an array of integers, indicating the order of columns to be rearranged. For instance, "0, 2, 4" indicates the result will include the first, third, and fifth columns of the original CSV document.

## Version

Supported on Version 22.1 or later.
