# UNPIVOT\_INFO

Used by
[EE\_UNPIVOT](../message/ee_unpivot) message.

```cpp
typedef struct _UNPIVOT_INFO {
	UINT cbSize;
	UINT nFlags;
	LPCWSTR pszSelect;
	LPCWSTR pszAttrLabel;
	LPCWSTR pszValueLabel;
	int nFooter;
} UNPIVOT_INFO;
```

## Fields

`cbSize`

Specifies sizeof( UNPIVOT\_INFO ).

`nFlags`

Not used. Must be 0.

`pszSelect`

Specifies the string to select which columns to unpivot. Examples are "2-5", "3-", "1,3,5". This field cannot be empty. Column numbers are one-based. The heading of a column can also be specified.

`pszAttrLabel`

Specifies the heading label for the attribute column to be created. The label must be shorter than MAX\_TOTAL\_LABEL (80) characters.

`pszValueLabel`

Specifies the heading label for the value column to be created. The label must be shorter than MAX\_TOTAL\_LABEL (80) characters.

`nFooter`

Specifies the number of rows in the footer. The footer rows are not converted, and they are removed from the document.

## Version

Supported on Version 21.4 or later.
