# Process All Files in a Folder (Tutorial) {{win}}

To replace strings in many files, use the [`ReplaceInFiles` method](tutorial_replace_in_files). If each file needs more work, open the files one after another. This macro deletes the spaces and tabs at the end of all lines, in all text files of a folder:

```javascript
#language = "JScript"
editor.NewFile();
document.write( "Changed files:\r\n" );
docList = document;

fso = new ActiveXObject( "Scripting.FileSystemObject" );
folder = fso.GetFolder( "C:\\Test" );
files = new Enumerator( folder.Files );
strList = "";
for( ; !files.atEnd(); files.moveNext() ) {
	strPath = files.item().Path;
	if( /\.txt$/i.test( strPath ) ) {
		editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
		document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
		if( !document.Saved ) {
			document.Save( document.FullName );
			strList += strPath + "\r\n";
		}
		document.Close();
	}
}
docList.Activate();
document.write( strList );
```

- The new document at the beginning lists the changed files. It also keeps EmEditor open, because EmEditor can close when a macro closes the last document.
- The [`Saved` property](../document/document_saved) is false if the macro changed the document, so the macro saves only the changed files.
- `folder.SubFolders` has the folders in this folder.

Before you run a macro on many files, make a copy of the folder. You cannot undo the changes after the files are closed.
