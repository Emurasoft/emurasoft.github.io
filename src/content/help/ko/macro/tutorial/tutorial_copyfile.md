# 파일 복사 (튜토리얼)

파일을 복사하려면 FileSystemObject의 CopyFile 메서드를 사용합니다.

다음 예제 코드는 열려 있는 파일의 백업을 만듭니다.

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

## 참고 자료

[Microsoft MSDN 라이브러리: CopyFile 메서드](https://docs.microsoft.com/en-us/previous-versions//e1wf9e7w(v=vs.85))
