# CLIP\_INFO

Used by [EE\_CLIP\_HISTORY](../message/ee_clip_history) message.

```cpp
typedef struct _CLIP_INFO {
	size_t cbSize;
	LPWSTR pszBuf;
	UINT cchBuf;
	UINT iPos;
	UINT nAction;
	UINT nFlags;
} CLIP_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( CLIP\_INFO ) before sending the [EE\_CLIP\_HISTORY](../message/ee_clip_history) message.

`pszBuf`

Specifies the buffer that receives the text, or the text to be inserted.

`cchBuf`

Specifies the size of the buffer in characters including the terminating NULL character. With CI\_GET\_CLIP, if this is 0, only the required size is returned, and `pszBuf` can be NULL. If the buffer is too small for an entry of the Clipboard history, the text is not copied.

`iPos`

Specifies a position in the Clipboard history. If (UINT)-1 is specified while `nAction` specifies CI\_GET\_CLIP, the actual clipboard contents are retrieved rather than getting from the
Clipboard history. If the Clipboard history is empty, the return value is -1.

`nAction`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| CI\_GET\_CLIP | Retrieves text at the specified position in the Clipboard history. |
| CI\_INSERT\_CLIP | Inserts text at the specified position in the Clipboard history. |
| CI\_REMOVE\_CLIP | Removes text at the specified position in the Clipboard history. |
| CI\_GET\_CLIP\_POS | Retrieves the current position in the Clipboard history. |
| CI\_SET\_CLIP\_POS | Sets the current position in the Clipboard history. |
| CI\_ROTATE\_CLIP | Rotates the Clipboard history. If `iPos` is positive, the first item moves to the end. If `iPos` is negative (for instance, (UINT)-1), the last item moves to the beginning. In Version 26.5.3 and earlier, CI\_ROTATE\_CLIP damages the text of the entry that moves. Use CI\_MOVE\_CLIP instead. |
| CI\_MOVE\_CLIP | Moves the specified position in the Clipboard history to another position. Supported on Version 20.1 or later. |
| CI\_GET\_CLIP\_TYPE | Retrieves the Clipboard format at the specified position in the `nFlags` field without retrieving the text. Supported on Version 22.0 or later. |
| CI\_CLIP\_AVAILABLE | Returns TRUE if text is available at the specified position in the Clipboard history. If `nFlags` includes CI\_FLAG\_HTML, returns TRUE if HTML text is available. If the position does not exist, returns -1, so compare the return value with TRUE. Supported on Version 21.0 or later. |

`nFlags`

When nAction is CI\_INSERT\_CLIP, this value specifies the format of the text to be inserted. When nAction is CI\_REMOVE\_CLIP, specify SEL\_TYPE\_CHAR to remove the entry. SEL\_TYPE\_LINE or SEL\_TYPE\_BOX changes an entry of this format to normal text, and the entry is not removed. When nAction is CI\_GET\_CLIP or CI\_GET\_CLIP\_TYPE, this value is filled with the actual Clipboard format. When nAction is CI\_MOVE\_CLIP, this value is the destination position. Otherwise this value must be zero, except for the flags listed below. If a format is needed, it is one of the following values.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_CHAR | The Clipboard format is normal text. |
| SEL\_TYPE\_LINE | The Clipboard format is lines of text. |
| SEL\_TYPE\_BOX | The Clipboard format is vertical selection of text. |
| SEL\_TYPE\_CELL | The Clipboard format is cells of a CSV document. |
| SEL\_TYPE\_TSV | The Clipboard has cells copied from a spreadsheet program such as Excel. This value is returned only when `iPos` is (UINT)-1. |

The following values can be combined with this field, except when nAction is CI\_MOVE\_CLIP.

| Value | Meaning |
| --- | --- |
| CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP | Prevents the current real Clipboard contents from being replaced by the Clipboard history. |
| CI\_FLAG\_HTML | Retrieves the HTML text instead of the plain text when nAction is CI\_GET\_CLIP, or checks the HTML text when nAction is CI\_CLIP\_AVAILABLE. Supported on Version 21.0 or later. When `iPos` is (UINT)-1, this flag does not retrieve the HTML text. |

## Version

Supported on Version 9.00 or later.
