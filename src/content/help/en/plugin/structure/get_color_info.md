# GET\_COLOR\_INFO

Used by [EE\_GET\_COLOR](../message/ee_get_color) message.

```cpp
typedef struct _GET_COLOR_INFO {
	UINT cbSize;
	BOOL bFind;
	UINT nIndex;
	COLORREF clrText;
	COLORREF clrBack;
	int nAttr;
} GET_COLOR_INFO;
```

## Fields

`cbSize`

\[In\] Size of this data structure, in bytes. Set this member to sizeof( GET\_COLOR\_INFO ) before sending the [EE\_GET\_COLOR](../message/ee_get_color) message.

`bFind`

\[in\] Specifies TRUE if retrieving colors for Find, or FALSE if retrieving colors for one of other parts.

`nIndex`

\[in\] Specifies the index to retrieve colors. If bFind is FALSE, the index must be less than MAX\_SMART\_COLOR. If bFind is TRUE, the index is 0 for the color of Find, or 1 or larger for the colors of the highlighted search strings.

`clrText`

\[out\] This member contains the text color after returning from the [EE\_GET\_COLOR](../message/ee_get_color) message. The value can be an RGB value of the color or one of the following values.

| Value | Meaning |
| --- | --- |
| DEFAULT\_COLOR | The Windows system color is used. |
| TRANSPARENT\_COLOR | The color is transparent. |

`clrBack`

\[out\] This member contains the background color after returning from the [EE\_GET\_COLOR](../message/ee_get_color) message. The value can be an RGB value of the color or one of the following values.

| Value | Meaning |
| --- | --- |
| DEFAULT\_COLOR | The Windows system color is used. |
| TRANSPARENT\_COLOR | The color is transparent. |

`nAttr`

\[out\] This member contains the style after returning from the [EE\_GET\_COLOR](../message/ee_get_color) message. The value is one of the following values.

| Value | Meaning |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | The font is normal. |
| SMART\_COLOR\_FONT\_UNDERLINE | The font is underlined. |
| SMART\_COLOR\_FONT\_BOLD | The font is bold. |
| SMART\_COLOR\_FONT\_ITALIC | The font is italic. |
| SMART\_COLOR\_FONT\_WIGGLY | The font is wiggly. |
| SMART\_COLOR\_FONT\_DOTTED | In case of lines, the specified lines are dotted. |
| SMART\_COLOR\_FONT\_THICK\_LINE | In case of lines, the specified lines are thick. |

## Version

Supported on Version 14.4 or later.
