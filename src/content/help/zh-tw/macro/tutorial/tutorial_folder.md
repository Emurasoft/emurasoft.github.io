# 處理資料夾中的所有檔案 (教學) {{win}}

若要在許多檔案中取代字串，請使用 [`ReplaceInFiles` 方法](tutorial_replace_in_files)。如果每個檔案需要更多處理，請逐一開啟檔案。此巨集會在資料夾的所有文字檔案中，刪除所有行尾的空格和 Tab：

```javascript
#language = "JScript"
editor.NewFile();
document.write( "已變更的檔案：\r\n" );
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

- 一開始建立的新文件會列出已變更的檔案。它也能讓 EmEditor 保持開啟，因為巨集關閉最後一個文件時，EmEditor 可能會關閉。
- 如果巨集變更了文件，[`Saved` 屬性](../document/document_saved)就會是 false，因此巨集只會儲存已變更的檔案。
- `folder.SubFolders` 包含此資料夾中的資料夾。

對許多檔案執行巨集之前，請先複製一份資料夾。檔案關閉之後，就無法復原變更。
