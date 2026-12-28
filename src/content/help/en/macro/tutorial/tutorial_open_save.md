# Open, Create, and Save Files (Tutorial)

## To Create a File

```javascript
editor.NewFile();
document.write( "Hello!" );
document.Save( "C:\\Test\\hello.txt" );
```

In a string of JavaScript, write each backslash twice.

After [`NewFile`](../editor/editor_newfile) or [`OpenFile`](../editor/editor_openfile), `document` is the new document.

## To Open a File

```javascript
strFile = "C:\\Test\\hello.txt";
if( shell.FileExists( strFile ) ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
else {
	alert( strFile + " does not exist." );
}
```

Use `eeOpenAllowNewWindow`. Without this flag, EmEditor opens the file in place of the current document, and asks whether to save its changes.

To specify the encoding, write one of the [encoding constants](../const/const_encoding) instead of 0, such as `eeEncodingUTF8`.

## To Save Changes

```javascript
document.Save( document.FullName );
```

If you call the [`Save` method](../document/document_save) without a name, the **Save As** dialog box appears. Use this for a new document, because its `FullName` is not a path yet:

```javascript
if( document.Untitled ) {
	document.Save();
}
else {
	document.Save( document.FullName );
}
```

This macro saves the document as UTF-8 without a signature (BOM):

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( "C:\\Test\\utf8.txt" );
```

## To Close a Document

```javascript
document.Saved = true;
document.Close();
```

The first line tells EmEditor that there is nothing to save, so no message appears. Leave the line out if EmEditor should ask.
