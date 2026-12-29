# Editor\_FindA

Searches an ANSI string. This inline function is obsolete. Newer plug-ins should use the Editor\_FindReplace inline function instead. You can use this inline function or explicitly send the
[EE\_FINDA](../message/ee_finda) message.

```cpp
BOOL Editor_FindA( HWND hwnd, UINT nFlags, LPCSTR szFind );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

You can specify a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_AROUND | Moves to start/end of the text. |
| FLAG\_FIND\_BOOKMARK | Sets bookmarks on lines where the string is matched. |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_COUNT | Counts the occurrences of the matched string. |
| FLAG\_FIND\_EMBEDDED\_NL | Matches embedded newlines in CSV documents and does not match other newlines. |
| FLAG\_FIND\_ESCAPE | Uses escape sequences. |
| FLAG\_FIND\_EXTRACT | Extracts matched lines to a new document. Supported on Version 14.6 or later. |
| FLAG\_FIND\_NEXT | Searches the string downward from the cursor position. If this flag is not set, searches the string upward. |
| FLAG\_FIND\_NO\_PROMPT | Suppresses displaying a dialog box even if no string is found. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_OPEN\_DOC | Searches all open documents in the same frame window. |
| FLAG\_FIND\_REG\_EXP | Uses a regular expression. |
| FLAG\_FIND\_SAVE\_HISTORY | Saves the searched string for repeated search. |
| FLAG\_FIND\_SELECT\_ALL | Selects all matched strings. |
| FLAG\_FIND\_SEL\_ONLY | Searches only in the selection. Supported on Version 14.6 or later. |

`szFind`

Specifies a string to search. The string is converted to Unicode with the ANSI code page for the encoding of the document. If the encoding is Unicode (including UTF-8), the system ANSI code page is used.

## Return Values

Returns 1 if the searched string is found, or 0 if not found. However, if the FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, or FLAG\_FIND\_EXTRACT flag is specified, the return value is the number of the occurrences of the matched string in the document. Nevertheless, if the searched string is not found
from the cursor position toward the specified direction, the return value is 0 even if the matched string is found in the rest of the document.
