# CELL\_LOGICAL\_INFO

Used by [EE\_INFO message](../message/ee_info) with EI\_CELL\_TO\_LOGICAL and EI\_LOGICAL\_TO\_CELL.

```cpp
typedef struct _CELL_LOGICAL_INFO
{
	POINT_PTR ptLogical;
	int iCsvColumn;
} CELL_LOGICAL_INFO;
```

## Fields

`ptLogical`

When used with EI\_CELL\_TO\_LOGICAL, the `y` member specifies the logical line, and the field receives the logical position of the beginning of the cell. When used with EI\_LOGICAL\_TO\_CELL, specifies the logical position.

`iCsvColumn`

When used with EI\_CELL\_TO\_LOGICAL, specifies the zero-based index of the column. When used with EI\_LOGICAL\_TO\_CELL, receives the zero-based index of the column at the logical position.

## Version

Supported on Version 20.1 or later.
