# Change the Encoding or the Newline Characters (Tutorial)

## To Change the Encoding

Set the [`Encoding` property](../document/document_encoding), and save the document:

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( document.FullName );
```

[`UnicodeSignature`](../document/document_unicodesignature) adds or removes the BOM of UTF-8. For the other encodings, see [Encoding Constants (Constants)](../const/const_encoding).

## To Change the Newline Characters

These commands change all the newline characters of the document, and save it:

| Newline characters | Line of the macro |
| --- | --- |
| CR+LF (Windows) | `editor.ExecuteCommandByID( 4105 );` |
| LF (UNIX, Mac) | `editor.ExecuteCommandByID( 4107 );` |

This macro changes the document to LF only if it is necessary:

```javascript
if( document.NewlineCode != eeLfOnly ) {
	editor.ExecuteCommandByID( 4107 );   // Save as LF
}
```

## To Change All the Files of a Folder {{win}}

This macro opens each text file of a folder, and saves it as UTF-8 with LF. Make a copy of the folder first:

```javascript
#language = "JScript"
fso = new ActiveXObject( "Scripting.FileSystemObject" );
files = new Enumerator( fso.GetFolder( "C:\\Test" ).Files );
n = 0;
for( ; !files.atEnd(); files.moveNext() ) {
	strPath = files.item().Path;
	if( !/\.txt$/i.test( strPath ) ) {
		continue;
	}
	editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
	document.Encoding = eeEncodingUTF8;
	document.UnicodeSignature = false;
	document.Save( strPath );
	if( document.NewlineCode != eeLfOnly ) {
		editor.ExecuteCommandByID( 4107 );   // Save as LF
	}
	document.close();
	n++;
}
alert( n + " files" );
```

EmEditor must know the old encoding when it opens a file. If the text of a file is not correct, write the encoding in the second parameter of [`OpenFile`](../editor/editor_openfile), such as `editor.OpenFile( strPath, eeEncodingShiftJIS, eeOpenAllowNewWindow );`.

## See Also

- [To Change the Encoding of a File](../../howto/file/file_encoding)
- [To Specify Newline Characters](../../howto/search/search_nl)
- [Process All Files in a Folder (Tutorial)](tutorial_folder)
