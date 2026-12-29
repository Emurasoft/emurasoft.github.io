# エンコードまたは改行コードを変更する (チュートリアル)

## エンコードを変更するには

[`Encoding` プロパティ](../document/document_encoding)を設定し、文書を保存します。

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( document.FullName );
```

[`UnicodeSignature`](../document/document_unicodesignature) は、UTF-8 の Unicode サイン (BOM) を追加または削除します。ほかのエンコードについては、[エンコード定数 (定数)](../const/const_encoding)を参照してください。

## 改行コードを変更するには

次のコマンドは、文書のすべての改行コードを変更し、文書を保存します。

| 改行コード | マクロの行 |
| --- | --- |
| CR+LF (Windows) | `editor.ExecuteCommandByID( 4105 );` |
| LF (UNIX、Mac) | `editor.ExecuteCommandByID( 4107 );` |

次のマクロは、必要な場合にだけ、文書の改行コードを LF に変更します。

```javascript
if( document.NewlineCode != eeLfOnly ) {
	editor.ExecuteCommandByID( 4107 );   // LFのみで保存
}
```

## フォルダー内のすべてのファイルを変更するには {{win}}

次のマクロは、フォルダー内の各テキスト ファイルを開き、改行コードが LF の UTF-8 で保存します。実行する前に、フォルダーのコピーを作成してください。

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
		editor.ExecuteCommandByID( 4107 );   // LFのみで保存
	}
	document.close();
	n++;
}
alert( n + " 個のファイルを処理しました。" );
```

ファイルを開く時に、元のエンコードが正しく認識される必要があります。文字化けする場合は、`editor.OpenFile( strPath, eeEncodingShiftJIS, eeOpenAllowNewWindow );` のように、[`OpenFile`](../editor/editor_openfile) の 2 番目のパラメーターにエンコードを指定します。

## 関連項目

- [ファイルのエンコードを変更するには](../../howto/file/file_encoding)
- [改行コードの指定方法](../../howto/search/search_nl)
- [フォルダー内のすべてのファイルを処理する (チュートリアル)](tutorial_folder)
