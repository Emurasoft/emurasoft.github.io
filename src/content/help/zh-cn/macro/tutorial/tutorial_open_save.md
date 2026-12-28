# 打开、新建和保存文件 (教程)

## 新建文件

```javascript
editor.NewFile();
document.write( "Hello!" );
document.Save( "C:\\Test\\hello.txt" );
```

在 JavaScript 的字符串中，每个反斜杠都要写两次。

调用 [`NewFile`](../editor/editor_newfile) 或 [`OpenFile`](../editor/editor_openfile) 之后，`document` 就是新打开的文档。

## 打开文件

```javascript
strFile = "C:\\Test\\hello.txt";
if( shell.FileExists( strFile ) ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
else {
	alert( strFile + " 不存在。" );
}
```

请使用 `eeOpenAllowNewWindow`。如果没有这个标志，EmEditor 会用该文件取代当前文档，并询问是否保存对当前文档的更改。

要指定编码，请将 0 换成[编码常数](../const/const_encoding)之一，例如 `eeEncodingUTF8`。

## 保存更改

```javascript
document.Save( document.FullName );
```

如果调用 [`Save` 方法](../document/document_save)时不指定名称，则会出现 **另存为** 对话框。对于新文档，请使用这种方式，因为它的 `FullName` 还不是路径：

```javascript
if( document.Untitled ) {
	document.Save();
}
else {
	document.Save( document.FullName );
}
```

下面的宏将文档保存为不带签名 (BOM) 的 UTF-8：

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( "C:\\Test\\utf8.txt" );
```

## 关闭文档

```javascript
document.Saved = true;
document.Close();
```

第一行告诉 EmEditor 没有需要保存的内容，因此不会显示消息。如果希望 EmEditor 询问是否保存，请省略这一行。
