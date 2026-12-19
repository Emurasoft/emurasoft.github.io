# 建立物件 (教學) {{win}}

這個章節介紹使用其他在 Windows 中可用的物件的簡便方法。要使用物件，用 JavaScript (JScript) 中的 ActiveXObject 物件或 VBScript 中的 CreateObject 函式。JavaScript (V8) 不支援此方法。

下面的例子用 WScript.Shell 物件來顯示目前的目錄。

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
alert( WshShell.CurrentDirectory );
```

### \[VBScript\]

```vbscript
Set WshShell = CreateObject( "WScript.Shell" )
alert WshShell.CurrentDirectory
```

## 參考

[ActiveXObject Object (JavaScript)](https://docs.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/7sw4ddf8%28v=vs.84%29)

[Microsoft MSDN Library: CreateObject Function (VBScript)](https://docs.microsoft.com/en-us/previous-versions//dcw63t7z%28v=vs.85%29)
