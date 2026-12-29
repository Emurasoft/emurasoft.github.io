# Filters Collection

Filters collection provides a collection of [Filter objects](../filter/index).

## Properties

| Property | Description |
| --- | --- |
| [`Count`](count) | Retrieves the number of items. |
| [`Item`](item) | Retrieves the [Filter object](../filter/index) for the specified index. |
| [`VisibleLinesAbove`](visible_lines_above) | Specifies the number of visible lines above the matched lines. |
| [`VisibleLinesBelow`](visible_lines_below) | Specifies the number of visible lines below the matched lines. |

## Methods

| Method | Description |
| --- | --- |
| [`Add`](add) | Adds a filter to the end of the list. |
| [`AddFind`](add_find) | Adds a string to search for, to use the collection with the `BatchFind` or `BatchFindInFiles` method. |
| [`AddReplace`](add_replace) | Adds a pair of a string to search for and a new string, to use the collection with the `BatchReplace` or `BatchReplaceInFiles` method. |
| [`Clear`](clear) | Removes all items in the collection. |
| [`Export`](export) | Exports the collection to a TSV file. |
| [`Import`](import) | Imports a TSV file to the collection. |
| [`Remove`](remove) | Removes a filter from the list. |

## Examples

### \[JavaScript\]

```javascript
list = new Enumerator( document.filters );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Value );
}
```

### \[VBScript\]

```vbscript
For Each item In document.filters
alert item.Value
Next
```

## Version

Supported on EmEditor Professional Version 16.0 or later.

```{toctree}
:hidden:
:maxdepth: 1
add
add_find
add_replace
clear
count
export
import
item
remove
visible_lines_above
visible_lines_below
```
