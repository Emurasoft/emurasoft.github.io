# Replace Many Words at Once (Tutorial)

The [`BatchReplace` method](../selection/batch_replace) replaces two or more words in one step. Add each pair to a [`Filters` collection](../filters/index):

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = document.selection.BatchReplace( fs, eeReplaceAll );
status = n + " words were replaced.";
```

You can undo all the changes with one **Undo**.

## To Use Options for Each Pair

The third parameter of [`AddReplace`](../filters/add_replace) has the options of the pair. This macro matches case in the first pair, and uses a regular expression in the second:

```javascript
fs = editor.filters;
fs.AddReplace( "IT", "ICT", eeFindReplaceCase | eeFindReplaceOnlyWord );
fs.AddReplace( "(\\d+)/(\\d+)/(\\d+)", "\\3-\\1-\\2", eeFindReplaceRegExp );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## To Exchange Two Words

By default, EmEditor replaces the first pair in the whole document, then the second pair, and so on. To exchange two words, all pairs must work at the same time. Add `eeExFindMulti`:

```javascript
fs = editor.filters;
fs.AddReplace( "left", "right" );
fs.AddReplace( "right", "left" );
document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

See [Difference Between Batch Replace All and Bulk Replace All](../../howto/search/batch_vs_bulk).

## To Use a List in a File

If you have many words, write them in a text file. Each line has a word, a tab, and the new word. The macro only needs the path of the file:

```javascript
fs = editor.filters;
fs.AddReplace( "C:\\Test\\words.txt", "", 0, eeExFindLinkFile );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## To Replace Words in Many Files

Use the same collection with the [`BatchReplaceInFiles` method](../editor/editor_batchreplaceinfiles):

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

With `eeReplaceBackup`, EmEditor saves the old files in the backup folder.

## See Also

- [To Find or Replace Several Words at Once](../../howto/search/search_batch)
- [Replace in Files (Tutorial)](tutorial_replace_in_files)
