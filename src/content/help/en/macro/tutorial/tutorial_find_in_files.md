# Search Files from a Macro (Tutorial)

The [`FindInFiles` method](../editor/editor_findinfiles) searches the files of a folder. This macro searches the text files of a folder and its subfolders, and shows a list in the Output Bar:

```javascript
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
status = n + " lines";
```

Double-click a line of the list to open the file.

- To search files with other extensions too, write them with a semicolon: `"C:\\Test\\*.txt;*.log"`.
- To detect the encoding of each file, add `eeOpenDetectUTF8` or `eeOpenDetectAll`.
- To stop after 1,000 results, write the limit in the last parameter.

## To Get the Results in a New Document

Without `eeFindOutput`, the results replace the current document. Make a new document first. This macro makes a list of all the e-mail addresses, without the names of the files:

```javascript
editor.NewFile();
editor.FindInFiles( "[\\w.+-]+@[\\w-]+\\.[\\w.]+", "C:\\Test\\*.txt", eeFindRecursive | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## To Use the List in the Macro

With `eeFindFileNamesOnly`, each line of the result is the path of a file and a colon. This macro removes the colon, and opens the first file of the list:

```javascript
editor.NewFile();
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindFileNamesOnly );
if( n > 0 ) {
	strPath = document.GetLine( 1 ).replace( /:\s*$/, "" );
	editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
}
```

## See Also

- [To Find a String in Files](../../howto/search/search_grep)
- [Replace in Files (Tutorial)](tutorial_replace_in_files)
