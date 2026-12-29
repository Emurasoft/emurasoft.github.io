# HISTORY\_INFO

Used by [EVENT\_HISTORY event](../event/index). This event is not sent in Fast View mode.

```cpp
typedef struct _HISTORY_INFO {
	size_t cbSize;
	UINT nFlags;
	POINT_PTR ptTop;
	POINT_PTR ptBottom;
	UINT nChar;
	LPCWSTR pszString;
} HISTORY_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. This member should be sizeof( HISTORY\_INFO ) before receiving the EVENT\_HISTORY event.

`nFlags`

Specifies a combination of the following values. The value masked by HISTORY\_TYPE\_MASK is the type of the operation, such as HISTORY\_INSERT\_CHAR. Other HISTORY\_\* types and flags defined in plugin.h may also be set.

| Value | Meaning |
| --- | --- |
| HISTORY\_INSERT\_CHAR | A character was inserted. |
| HISTORY\_BACK\_SPACE | The back space key was pressed to remove a character. |
| HISTORY\_DELETE\_CHAR | The Delete key was pressed to remove a character. |
| HISTORY\_INSERT\_STRING | A string was inserted. |
| HISTORY\_DELETE\_STRING | A string was deleted. |
| HISTORY\_MODIFIED | The document had already been modified before this change. This flag is not set for typed characters. |
| HISTORY\_COMBINED | This history event should be combined with earlier event(s). |
| HISTORY\_CR\_ONLY | The removed character was CR only. |
| HISTORY\_LF\_ONLY | The removed character was LF only. |
| HISTORY\_SEL\_BOX | The inserted string was a vertical selection. |
| HISTORY\_INSIDE\_UNDO | The operation was inside the Undo command. |
| HISTORY\_INSIDE\_REDO | The operation was inside the Redo command. |

EmEditor also sends other values for changes that it uses internally. Ignore the values that are not in this table.

`ptTop`

The position of the change in logical coordinates, beginning at 0. If the type is HISTORY\_INSERT\_CHAR, this is the position after the inserted character. If the type is HISTORY\_BACK\_SPACE or HISTORY\_DELETE\_CHAR, this is the position where the removed character was. If the type is HISTORY\_INSERT\_STRING, this is the position where the inserted string begins. If the type is HISTORY\_DELETE\_STRING, this is the position where the removed string began.

`ptBottom`

If the type is HISTORY\_INSERT\_STRING, this is the position where the inserted string ends. Otherwise, do not use this member.

`nChar`

If the type is HISTORY\_INSERT\_CHAR, this member contains the character inserted. If the type is HISTORY\_BACK\_SPACE or HISTORY\_DELETE\_CHAR, this member contains the character removed.

`pszString`

If the type is HISTORY\_DELETE\_STRING, this member contains the string removed. If the type is HISTORY\_INSERT\_STRING, this member can contain the string inserted, but it is empty for some operations. Use `ptTop` and `ptBottom` to retrieve the inserted text.

The structure is not a copy. If you change `ptTop` (`ptBottom` if the type is HISTORY\_INSERT\_STRING) in the event, EmEditor can move the cursor to this position. Do not change the structure if you do not want this.

## Version

Supported on Version 9.00 or later.
