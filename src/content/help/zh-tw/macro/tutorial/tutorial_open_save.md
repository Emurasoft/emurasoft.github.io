# 開啟、建立和儲存檔案 (教學)

## 建立檔案

```javascript
editor.NewFile();
document.write( "Hello!" );
document.Save( "C:\\Test\\hello.txt" );
```

在 JavaScript 的字串中，每個反斜線都要寫兩次。

執行 [`NewFile`](../editor/editor_newfile) 或 [`OpenFile`](../editor/editor_openfile) 之後，`document` 就是新的文件。

## 開啟檔案

```javascript
strFile = "C:\\Test\\hello.txt";
if( shell.FileExists( strFile ) ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
else {
	alert( strFile + " 不存在。" );
}
```

請使用 `eeOpenAllowNewWindow`。如果沒有此旗標，EmEditor 會以開啟的檔案取代目前的文件，並詢問是否儲存目前文件的變更。

若要指定編碼，請將 0 換成其中一個[編碼常數](../const/const_encoding)，例如 `eeEncodingUTF8`。

## 儲存變更

```javascript
document.Save( document.FullName );
```

如果呼叫 [`Save` 方法](../document/document_save)時沒有指定名稱，就會出現 **另存新檔** 對話方塊。新文件請使用這種方式，因為它的 `FullName` 還不是路徑：

```javascript
if( document.Untitled ) {
	document.Save();
}
else {
	document.Save( document.FullName );
}
```

此巨集會將文件儲存為不帶簽名 (BOM) 的 UTF-8：

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( "C:\\Test\\utf8.txt" );
```

## 關閉文件

```javascript
document.Saved = true;
document.Close();
```

第一行會告訴 EmEditor 沒有需要儲存的內容，因此不會出現訊息。如果希望 EmEditor 詢問，請省略這一行。
