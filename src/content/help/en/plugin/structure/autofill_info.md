# AUTOFILL\_INFO

Used by [EE\_AUTOFILL](../message/ee_autofill) message.

```cpp
typedef struct _AUTOFILL_INFO {
	UINT cbSize;
	POINT_PTR ptSrcCellStart;
	POINT_PTR ptSrcCellEnd;
	POINT_PTR ptDestCellStart;
	POINT_PTR ptDestCellEnd;
	DWORD dwFlags;
	INT64 nIncrement;
} AUTOFILL_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( AUTOFILL\_INFO ) before sending the [EE\_AUTOFILL](../message/ee_autofill) message.

`ptSrcCellStart`

Specifies the first cell of the source range. The `x` member is the zero-based index of the column, and the `y` member is the zero-based logical line number. The other three positions are specified in the same way.

`ptSrcCellEnd`

Specifies the last cell of the source range.

`ptDestCellStart`

Specifies the first cell of the destination range. The destination range must have the same columns as the source range to fill vertically, or the same lines to fill horizontally. Otherwise, the message fails with E\_INVALIDARG.

`ptDestCellEnd`

Specifies the last cell of the destination range.

`dwFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FILL\_DEFAULT | EmEditor determines the values to fill the destination cells. |
| FLAG\_FILL\_COPY | Copies the values from the source range to the target range, repeating if necessary. |
| FLAG\_FILL\_SERIES | Extends the values in the source range into the target range as a series. |
| FLAG\_FILL\_FLASH | Performs the Flash Fill action, i.e. extends the values from the source range into the target range based on the detected pattern. This flag is valid only for the vertical direction. |
| FLAG\_FILL\_DONT\_OVERWRITE | The AutoFill action will not overwrite the existing cells in the target range. Cannot combine with FLAG\_FILL\_FLASH. |
| FLAG\_FILL\_REPEAT | The AutoFill action will be repeated with the new value on a non-empty cell. Cannot combine with FLAG\_FILL\_FLASH. |
| FLAG\_FILL\_EXPAND\_SELECTION | Selects the destination cells after the AutoFill action. |

`nIncrement`

Specifies the increment for a series if only one cell is specified for the source range and if **FLAG\_FILL\_SERIES** is specified for the `dwFlags` member.

## Version

Supported on Version 17.5 or later.
