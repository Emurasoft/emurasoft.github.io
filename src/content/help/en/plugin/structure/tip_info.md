# TIP\_INFO

Used by [EE\_SHOW\_TIP](../message/ee_show_tip) message.

```cpp
typedef struct _TIP_INFO {
	UINT cbSize;
	LPCWSTR pszTip;
	POINT_PTR ptCaret;
	POINT ptDev;
	UINT nFlags;
} TIP_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( TIP\_INFO ) before sending the [EE\_SHOW\_TIP](../message/ee_show_tip) message.

`pszTip`

Specifies the text to display in the tooltip. The length of the text must be no more than 3,999 characters long. The string may include clickable text specified in this form: "\<a href="url"\>clickable text\</a\>".

`ptCaret`

Currently not used.

`ptDev`

Currently not used.

`nFlags`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| SHOW\_TIP\_ACTIVE\_STRING | Displays the tooltip at the active string where the mouse pointer is hovered. |
| SHOW\_TIP\_CURRENT\_CARET | Displays the tooltip at the caret position. |
| SHOW\_TIP\_CURRENT\_MOUSE | Displays the tooltip at the mouse pointer position. |
| SHOW\_TIP\_HIDE | Hides the tooltip if already displayed. |

## Version

Supported on Version 16.9 or later.
