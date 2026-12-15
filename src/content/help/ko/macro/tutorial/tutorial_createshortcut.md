# 바로 가기 만들기 (튜토리얼) {{win}}

바로 가기를 만들려면 WshShell 개체의 CreateShortcut 메서드를 사용합니다.

다음 예제 코드는 열려 있는 파일의 바로 가기를 바탕 화면에 만듭니다.

### \[JavaScript (JScript)\]

```javascript
if( document.FullName == "" ) {
    alert( "The file is untitled." );
}
else {
    WshShell = new ActiveXObject( "WScript.Shell" );
    strDesktop = WshShell.SpecialFolders("Desktop");
    oShellLink = WshShell.CreateShortcut(strDesktop + "\\Shortcut to My File.lnk");
    oShellLink.TargetPath = document.FullName;
    oShellLink.WindowStyle = 1;
    oShellLink.Description = "Shortcut to My File";
    oShellLink.WorkingDirectory = strDesktop;
    oShellLink.Save();
}
```

### \[VBScript\]

```vbscript
If document.FullName = "" Then
alert "The file is untitled."
Else
Set WshShell = CreateObject( "WScript.Shell" )
strDesktop = WshShell.SpecialFolders("Desktop")
Set oShellLink = WshShell.CreateShortcut(strDesktop & "\Shortcut to My File.lnk")
oShellLink.TargetPath = document.FullName
oShellLink.WindowStyle = 1
oShellLink.Description = "Shortcut to My File"
oShellLink.WorkingDirectory = strDesktop
oShellLink.Save
End If
```

## 참고 자료

[Microsoft MSDN 라이브러리: CreateShortcut 메서드](https://docs.microsoft.com/en-us/previous-versions//xsy6k3ys(v=vs.85))
