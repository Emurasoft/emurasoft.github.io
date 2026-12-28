# Filter Lines (Tutorial)

The [`Filter` method](../document/filter) shows only the lines that contain a string, as the [Filter toolbar](../../howto/search/search_filter) does.

This macro shows the lines that contain "error", but not the lines that contain "test":

```javascript
document.Filter( "error", 0, 0 );
document.Filter( "test", 0, eeFindKeepPrevious | eeFindNegative );
```

The second line uses `eeFindKeepPrevious`, so that the first filter is not removed.

To show all the lines again:

```javascript
document.Filter( "", 0, 0 );
```

## To Copy the Lines to a New Document

This macro writes the lines that contain "error" to a new document. A filter is not necessary:

```javascript
n = document.selection.Find( "error", eeFindExtract | eeFindLineOnly );
alert( n );
```

## To Delete the Lines

This macro deletes all the lines that contain "error", with their newline characters:

```javascript
document.selection.Replace( "^.*error.*\\n", "", eeReplaceAll | eeFindReplaceRegExp );
```

To use many conditions at once, see the [`Filters` collection](../filters/index).
