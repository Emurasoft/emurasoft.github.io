# FindRepeat Method (Selection Object)

Repeats the previous search for the same string.

### \[JavaScript\]

```javascript
bFound = document.selection.FindRepeat( nFlags );
```

### \[VBScript\]

```vbscript
bFound = document.selection.FindRepeat( nFlags )
```

## Parameters

`nFlags`

Specifies a combination of the following values:

|     |     |
| --- | --- |
| eeFindRepeatNext | Searches downward from the cursor position. |
| eeFindRepeatPrevious | Searches upward from the cursor position. |
| eeFindRepeatWord | Searches for the word at the cursor position if the selection is empty. |

## Return Values

Returns true if the string is found, or false if not.

## Version

Supported on EmEditor Professional Version 4.00 or later.
