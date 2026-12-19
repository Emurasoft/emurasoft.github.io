# 複製一個檔案 (教學)

要複製一個檔案，用 FileSystemObject 中的 CopyFile 方法。

下面的範例代碼會建立一個開啟檔案的備份。

### \[JavaScript (JScript)\]

```javascript
if( document.FullName == '' ){
    alert( "The file is untitled." );
}
else {
    fso = new ActiveXObject( "Scripting.FileSystemObject" );
    fso.CopyFile( document.FullName, document.FullName + ".bak" );
}
```

### \[VBScript\]

```vbscript
If document.FullName = "" Then
alert "The file is untitled."
Else
Set fso = CreateObject( "Scripting.FileSystemObject" )
fso.CopyFile document.FullName, document.FullName + ".bak"
End If
```

## 參考

[Microsoft MSDN Library: CopyFile Method](https://docs.microsoft.com/en-us/previous-versions//e1wf9e7w(v=vs.85))
