# EE\_REPLACEA

Replaces an ANSI string. This message is obsolete. The newer plug-in should use the EE\_FIND\_REPLACE message instead. You can send this message explicitly or use the
[Editor\_ReplaceA](../macro/editor_replacea) inline function.

```cpp
EE_REPLACEA
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCSTR) szFindReplace;
```

## Parameters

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

Specifies a string to search and a string to replace to. You must specify
the string to search and the string to replace to in this order, and the null
character ('\\0') must be inserted between the two. The strings are converted to Unicode with the ANSI code page for the encoding of the document. If the encoding is Unicode (including UTF-8), the system ANSI code page is used.

## Return Values

If the message succeeds, the return value is nonzero. If the message fails,
the return value is zero. If FLAG\_REPLACE\_ALL is specified, the return value is the number of replacements, zero if the string is not found, or -1 if an error occurs. In Fast View mode, the message always fails. Use the [EE\_FIND\_REPLACE](ee_find_replace) message instead.
