# Work with All Open Documents (Tutorial)

The [`Documents` collection](../documents/index) has all the documents of the current group of tabs. This macro replaces a string in each document:

```javascript
nCount = 0;
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	docs.Item( i ).Activate();
	nCount += document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
}
alert( nCount + " strings" );
```

The [`Activate` method](../document/document_activate) shows the document. After this method, `document` is this document.

For a simple search or replacement, a loop is not necessary. The `eeFindReplaceOpenDoc` flag works on all the documents of the group:

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase | eeFindReplaceOpenDoc );
```

## To Join All Documents into One

```javascript
list = [];
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	list.push( docs.Item( i ).Text );
}
editor.NewFile();
document.write( list.join( "\r\n" ) );
```

## Without Writing a Loop

The [**Run with Temporary Options** command](../../cmd/macros/macro_run_options) can run any macro on each open document, or on the files that you add.
