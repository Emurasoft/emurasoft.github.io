# Editor\_ReplaceW

Replaces a Unicode string. This inline function is obsolete. Newer plug-ins should use the Editor\_FindReplace inline function instead. You can use this inline function or explicitly send
the [EE\_REPLACEW](../message/ee_replacew) message.

```cpp
int Editor_ReplaceW( HWND hwnd, UINT nFlags, LPCWSTR szFindReplace );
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

Specifies a string to search and a string to replace. You must specify
the string to search and the string to replace, in that order. The null
character ('\\0') must be inserted between the two.

## Return Values

If the message succeeds, the return value is nonzero. If the message fails,
the return value is zero. If FLAG\_REPLACE\_ALL is specified, the return value is the number of replacements, zero if the string is not found, or -1 if an error occurs. In Fast View mode, the message always fails. Use the [EE\_FIND\_REPLACE](../message/ee_find_replace) message instead.

## Examples

The following example replaces all `colour` with `color`. A null character separates the string to find from the string to replace with.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ReplaceW( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"colour\0color" );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
