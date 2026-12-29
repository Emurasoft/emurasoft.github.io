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

## Remarks

If the cursor is at the beginning of the word, eeFindRepeatWord finds the word at the cursor first. Select the word before you call the method to go to the next one.

At the end of the document, a message asks whether to continue from the beginning. To search without this message, use the [`Find` method](selection_find) with eeFindReplaceQuiet.

## Examples

### \[JavaScript\]

The following example goes to the next place that contains the word at the cursor.

```javascript
document.selection.SelectWord();
document.selection.FindRepeat( eeFindRepeatNext | eeFindRepeatWord );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
