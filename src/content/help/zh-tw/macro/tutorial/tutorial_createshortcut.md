# 建立一個捷徑 (教學) {{win}}

要建立一個捷徑，用 WshShell 物件的 CreateShortcut 方法。

下面的範例代碼在桌面上建立一個已開啟的檔案的捷徑。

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

## 參考

[Microsoft MSDN Library: CreateShortcut Method](https://docs.microsoft.com/en-us/previous-versions//xsy6k3ys(v=vs.85))
