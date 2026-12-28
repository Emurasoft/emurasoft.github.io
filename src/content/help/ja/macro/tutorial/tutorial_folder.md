# フォルダー内のすべてのファイルを処理する (チュートリアル) {{win}}

多数のファイルの文字列を置換するには、[`ReplaceInFiles` メソッド](tutorial_replace_in_files)を使用します。置換以外の処理も必要な場合は、ファイルを 1 つずつ開いて処理します。次のマクロは、フォルダー内のすべてのテキスト ファイルで、すべての行の末尾の空白とタブを削除します。

```javascript
#language = "JScript"
editor.NewFile();
document.write( "変更したファイル:\r\n" );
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

- 最初に作成する新しい文書には、変更したファイルの一覧を出力します。この文書には、EmEditor が終了しないようにする役割もあります。マクロが最後の文書を閉じると、EmEditor が終了することがあるためです。
- マクロが文書を変更した場合、[`Saved` プロパティ](../document/document_saved)は false になります。そのため、変更したファイルだけが保存されます。
- `folder.SubFolders` には、このフォルダー内のフォルダーが含まれています。

多数のファイルに対してマクロを実行する前に、フォルダーのコピーを作成してください。ファイルを閉じた後は、変更を元に戻すことができません。
