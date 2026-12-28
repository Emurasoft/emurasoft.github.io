# 处理文件夹中的所有文件 (教程) {{win}}

要在多个文件中替换字符串，请使用 [`ReplaceInFiles` 方法](tutorial_replace_in_files)。如果每个文件还需要其他处理，请逐个打开文件。下面的宏在文件夹的所有文本文件中，删除所有行末尾的空格和制表符：

```javascript
#language = "JScript"
editor.NewFile();
document.write( "已更改的文件：\r\n" );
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

- 开头新建的文档用于列出已更改的文件。它还能让 EmEditor 保持打开，因为宏关闭最后一个文档时，EmEditor 可能会随之关闭。
- 如果宏更改了文档，[`Saved` 属性](../document/document_saved)就会变为 false，因此宏只保存已更改的文件。
- `folder.SubFolders` 包含此文件夹中的子文件夹。

对大量文件运行宏之前，请先复制一份文件夹。文件关闭后，就无法撤消更改。
