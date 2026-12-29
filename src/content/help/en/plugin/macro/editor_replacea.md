# Editor\_ReplaceA

Replaces an ANSI string. This inline function is obsolete. Newer plug-ins should use the Editor\_FindReplace inline function instead. You can use this inline function or explicitly send the
[EE\_REPLACEA](../message/ee_replacea) message.

```cpp
int Editor_ReplaceA( HWND hwnd, UINT nFlags, LPCSTR szFindReplace );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

You can specify a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_CASE | Matches case. |
| FLAG\_FIND\_EMBEDDED\_NL | Matches embedded newlines in CSV documents and does not match other newlines. |
| FLAG\_FIND\_ESCAPE | Uses escape sequences. |
| FLAG\_FIND\_NO\_PROMPT | Suppresses displaying a dialog box even if no string is found. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_OPEN\_DOC | Searches all open documents in the same frame window. |
| FLAG\_FIND\_REG\_EXP | Uses a regular expression. |
| FLAG\_FIND\_SAVE\_HISTORY | Saves the searched string for repeated search. |
| FLAG\_REPLACE\_ALL | Replaces all occurrences. |
| FLAG\_REPLACE\_SEL\_ONLY | Replaces only in the selection when specified with FLAG\_REPLACE\_ALL. |

`szFindReplace`

Specifies a string to search and a string to replace. You must specify the
string to search and the string to replace, in that order. The null
character ('\\0') must be inserted between the two. The strings are converted to Unicode with the ANSI code page for the encoding of the document. If the encoding is Unicode (including UTF-8), the system ANSI code page is used.

## Return Values

If the message succeeds, the return value is nonzero. If the message fails,
the return value is zero. If FLAG\_REPLACE\_ALL is specified, the return value is the number of replacements, zero if the string is not found, or -1 if an error occurs. In Fast View mode, the message always fails. Use the [EE\_FIND\_REPLACE](../message/ee_find_replace) message instead.
