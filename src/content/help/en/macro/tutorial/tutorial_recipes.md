# Useful Short Macros (Tutorial)

You can use these macros as they are, or as a beginning for your own. To use one, copy it to a new document, save it with the `.jsee` extension, and select [**Select This**](../../cmd/macros/macro_select_this) on the **Macros** menu. Then [run the macro](tutorial_run).

## Remove Extra Spaces and Empty Lines

This macro removes the spaces at the end of lines, and leaves only one empty line between paragraphs:

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
document.selection.Replace( "^\\n(?=\\n)", "", eeReplaceAll | eeFindReplaceRegExp );
```

## Put Quotation Marks around Each Line

This macro makes a list for a program or for SQL:

```javascript
document.selection.Replace( "^(.+)$", "'\\1',", eeReplaceAll | eeFindReplaceRegExp );
```

## Count a Word

This macro counts the word at the cursor in the whole document:

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
str = document.selection.Text;
n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
alert( str + ": " + n );
```

## Add Up the Numbers

This macro adds up the numbers of the selected lines or of the selected column:

```javascript
alert( "Sum: " + document.selection.Sum + "\r\nAverage: " + document.selection.Average );
```

## Insert the Date

This macro inserts the date in the form 2026-01-31:

```javascript
d = new Date();
m = d.getMonth() + 1;
day = d.getDate();
document.write( d.getFullYear() + "-" + ( m < 10 ? "0" : "" ) + m + "-" + ( day < 10 ? "0" : "" ) + day );
```

## Insert the File Name

This macro inserts the name of the file without its extension:

```javascript
document.write( document.Name.replace( /\.[^.]*$/, "" ) );
```

## Put the Selected Text in an HTML Tag

```javascript
str = prompt( "Tag:", "b" );
if( str != "" ) {
	document.selection.Text = "<" + str + ">" + document.selection.Text + "</" + str + ">";
}
```

## Copy Each Matched String to a New Document

This macro makes a list of all the web addresses of the document:

```javascript
document.selection.Find( "https?://[^\\s\"'<>)]+", eeFindExtract | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## See Also

- [Find the Right Method (Tutorial)](tutorial_tasks)
- [Make a Toolbar Button for a Macro (Tutorial)](tutorial_toolbar)
- [Work with Dates and Times (Tutorial)](tutorial_date)
- [Work with Numbers (Tutorial)](tutorial_numbers)
