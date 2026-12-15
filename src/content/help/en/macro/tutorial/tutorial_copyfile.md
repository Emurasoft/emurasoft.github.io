# Copy a File (Tutorial)

To copy a file, use the CopyFile Method of a FileSystemObject.

The following example code creates a backup of an open file.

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

## References

[Microsoft MSDN Library: CopyFile Method](https://docs.microsoft.com/en-us/previous-versions//e1wf9e7w(v=vs.85))
