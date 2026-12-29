# BookmarkCount Property (Document Object)

Retrieves the number of bookmarks in the document.

### \[JavaScript\]

```javascript
n = document.BookmarkCount;
```

### \[VBScript\]

```vbscript
n = document.BookmarkCount
```

## Examples

### \[JavaScript\]

The following example sets a bookmark on the current line, and displays the number of the bookmarks.

```javascript
document.selection.SetBookmark();
alert( document.BookmarkCount );
```

## Version

Supported on EmEditor Professional Version 17.9 or later.
