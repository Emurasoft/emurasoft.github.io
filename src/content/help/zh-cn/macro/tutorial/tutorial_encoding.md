# 更改编码或换行符 (教程)

## 更改编码

设置 [`Encoding` 属性](../document/document_encoding)，然后保存文档：

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( document.FullName );
```

[`UnicodeSignature`](../document/document_unicodesignature) 用于添加或删除 UTF-8 的 BOM。有关其他编码，请参阅[编码常数 (常数)](../const/const_encoding)。

## 更改换行符

以下命令更改文档中的所有换行符，并保存文档：

| 换行符 | 宏的代码 |
| --- | --- |
| CR+LF (Windows) | `editor.ExecuteCommandByID( 4105 );` |
| LF (UNIX、Mac) | `editor.ExecuteCommandByID( 4107 );` |

下面的宏只在必要时将文档的换行符更改为 LF：

```javascript
if( document.NewlineCode != eeLfOnly ) {
	editor.ExecuteCommandByID( 4107 );   // 保存为 LF
}
```

## 更改文件夹中的所有文件 {{win}}

下面的宏逐个打开文件夹中的文本文件，并将其保存为使用 LF 的 UTF-8 文件。请先复制一份文件夹：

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
		editor.ExecuteCommandByID( 4107 );   // 保存为 LF
	}
	document.close();
	n++;
}
alert( n + " 个文件" );
```

打开文件时，EmEditor 必须知道文件原来的编码。如果某个文件的文本显示不正确，请在 [`OpenFile`](../editor/editor_openfile) 的第二个参数中写上编码，例如 `editor.OpenFile( strPath, eeEncodingShiftJIS, eeOpenAllowNewWindow );`。

## 另请参阅

- [更改文件的编码](../../howto/file/file_encoding)
- [指定换行符](../../howto/search/search_nl)
- [处理文件夹中的所有文件 (教程)](tutorial_folder)
