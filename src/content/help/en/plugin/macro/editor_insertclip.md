# Editor\_InsertClip

Inserts text at the specified position in the Clipboard history. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

```cpp
UINT Editor_InsertClip( HWND hwnd, LPCWSTR pszText, UINT iPos, UINT nFlags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszText`

Specifies the text to be inserted.

`iPos`

Specifies the position in the Clipboard history where the text is inserted. If the position does not exist, the text is added at the end.

`nFlags`

Specifies the format of the text to be inserted. If `iPos` is 0, the contents of the Clipboard are also replaced by the first entry of the Clipboard history. To prevent this, combine CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_CHAR | The Clipboard format is normal text. |
| SEL\_TYPE\_LINE | The Clipboard format is lines of text. |
| SEL\_TYPE\_BOX | The Clipboard format is vertical selection of text. |
| SEL\_TYPE\_CELL | The Clipboard format is cells of a CSV document. |

## Return Values

The return value is the position in the Clipboard history where the new text is inserted. If the message fails, the return value is -1.

## Version

Supported on EmEditor Version 9.00 or later.
