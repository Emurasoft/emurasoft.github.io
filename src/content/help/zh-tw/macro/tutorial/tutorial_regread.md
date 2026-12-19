# 操作登錄 (教學) {{win}}

要操作登錄，用 RegRead 方法，RegWrite 方法，和 WshShell 物件 的 RegDelete 方法。

下面的範例代碼會從登錄上讀取所選巨集的檔案名稱，並顯示它。

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
str = WshShell.RegRead( "HKCU\\Software\\EmSoft\\EmEditor v3\\Common\\MacroFile" );
alert( str );
```

### \[VBScript\]

```vbscript
Set WshShell = CreateObject( "WScript.Shell" )
str = WshShell.RegRead( "HKCU\Software\EmSoft\EmEditor v3\Common\MacroFile" )
alert str
```

## 提示:

在 JavaScript 中，如果您想要在一個字串中包括一個反斜杠 "\\"，它必須在前面加上另一個反斜杠 "\\\\"。

## 參考

[Microsoft MSDN Library: RegRead Method](https://docs.microsoft.com/en-us/previous-versions//x05fawxd(v=vs.85))
