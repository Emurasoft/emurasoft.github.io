# 變更編碼或換行字元 (教學)

## 變更編碼

設定 [`Encoding` 屬性](../document/document_encoding)，然後儲存文件：

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( document.FullName );
```

[`UnicodeSignature`](../document/document_unicodesignature) 可新增或移除 UTF-8 的簽名 (BOM)。如需其他編碼，請參閱[編碼常數 (常數)](../const/const_encoding)。

## 變更換行字元

下列命令會變更文件中的所有換行字元，並儲存文件：

| 換行字元 | 巨集中的寫法 |
| --- | --- |
| CR+LF (Windows) | `editor.ExecuteCommandByID( 4105 );` |
| LF (UNIX、Mac) | `editor.ExecuteCommandByID( 4107 );` |

此巨集只在必要時才將文件變更為 LF：

```javascript
if( document.NewlineCode != eeLfOnly ) {
	editor.ExecuteCommandByID( 4107 );   // 以 LF 儲存
}
```

## 變更資料夾中的所有檔案 {{win}}

此巨集會開啟資料夾中的每個文字檔案，並以使用 LF 的 UTF-8 儲存。請先複製一份資料夾：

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
		editor.ExecuteCommandByID( 4107 );   // 以 LF 儲存
	}
	document.close();
	n++;
}
alert( n + " 個檔案" );
```

EmEditor 開啟檔案時，必須知道原來的編碼。如果檔案的文字不正確，請在 [`OpenFile`](../editor/editor_openfile) 的第二個參數中寫上編碼，例如 `editor.OpenFile( strPath, eeEncodingShiftJIS, eeOpenAllowNewWindow );`。

## 另請參閱

- [變更檔案的編碼](../../howto/file/file_encoding)
- [指定換行符號](../../howto/search/search_nl)
- [處理資料夾中的所有檔案 (教學)](tutorial_folder)
