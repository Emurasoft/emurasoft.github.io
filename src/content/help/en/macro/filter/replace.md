# Replace Property (Filter Object)

Specifies the string that replaces the found string. The [`BatchReplace`](../selection/batch_replace) and [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) methods use it.

### \[JavaScript\]

```javascript
s = item.Replace;
item.Replace = s;
```

### \[VBScript\]

```vbscript
s = item.Replace
item.Replace = s
```

## Examples

### \[JavaScript\]

The following example prepares two pairs of words, displays the second pair, and replaces all of them in the document.

```javascript
fs = document.filters;
fs.Clear();
fs.AddReplace( "apple", "orange" );
fs.AddReplace( "banana", "melon" );
alert( fs.Item( 2 ).Value + " -> " + fs.Item( 2 ).Replace );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## Version

Supported on EmEditor Professional Version 19.9 or later.
