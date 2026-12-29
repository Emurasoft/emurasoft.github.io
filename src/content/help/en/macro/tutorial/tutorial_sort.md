# Sort Lines and Delete Duplicates (Tutorial)

This macro deletes the duplicate lines, and sorts the other lines from A to Z:

```javascript
document.DeleteDuplicates();
document.Sort( "A+", eeSortIgnoreCase );
```

The first parameter of the [`Sort` method](../document/sort) is a letter for the kind of sorting, and `+` or `-` for the order:

| Value | Order |
| --- | --- |
| `A+` | Text, from A to Z |
| `N-` | Numbers, the largest first |
| `D-` | Dates, the newest first |
| `L+` | The shortest line first |
| `O-` | The most frequent line first |
| `R` | Random |

To sort only the selected lines, add `eeSortSelectionOnly`:

```javascript
document.Sort( "A+", eeSortSelectionOnly );
```

## To Sort a CSV Document

Write the number of the column and `>` before the letter. This macro sorts by column 2, and then by the numbers of column 3. The first line has the names of the columns, and stays at the top:

```javascript
document.HeadingLines = 1;
document.Sort( "2>A+,3>N-", 0 );
```

## To See the Duplicates First

This macro only sets a bookmark on the duplicate lines. You can then look at them, and delete them with [**Delete Bookmarked Lines**](../../cmd/bookmarks/bookmark_delete):

```javascript
n = document.DeleteDuplicates( "", eeBookmark );
alert( n + " duplicate lines" );
```

For a CSV document, write the columns to compare, such as `"1"` or `"1,3"`, in the first parameter.

## To Sort Words in One Line

The [`Sort` method of the `Selection` object](../selection/sort) divides the selected text, and sorts the parts:

```javascript
document.selection.SelectAll();
document.selection.Sort( ", ", "A+", eeRemoveDuplicates );
```

This changes `cherry, apple, banana, apple` to `apple, banana, cherry`.

## See Also

- [To Sort Lines or CSV Rows](../../howto/edit/edit_sort)
- [To Remove Duplicate Lines](../../howto/edit/edit_duplicates)
