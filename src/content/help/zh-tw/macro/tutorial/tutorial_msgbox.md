# 顯示一個訊息方塊 (教學) {{win}}

要在一個訊息方塊中顯示簡單的文字，您能用 [alert 方法](../window/window_alert) 或 [confirm 方法](../window/window_confirm)。然而，alert 方法僅顯示「OK」按鈕，而 confirm 方法僅顯示「OK」和「Cancel」按鈕。要在訊息方塊中顯示更多復雜的文字，請用 WshShell 物件的 Popup 方法。

下面的範例代碼顯示文字 Continue? 以及 YES，NO 和 CANCEL 按鈕。變數 n 的數值是 6 如果選擇了 YES 按鈕，變為 7 如果選擇了 NO 按鈕，或 2 如果選擇了 CANCEL 按鈕。

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
n = WshShell.Popup( "Continue?", 0, "EmEditor", 3 );
```

### \[VBScript\]

```vbscript
Set WshShell = CreateObject( "WScript.Shell" )
n = WshShell.Popup( "Continue?", 0, "EmEditor", 3 )
```

## 參考

[Microsoft MSDN Library: Popup Method](https://docs.microsoft.com/en-us/previous-versions//x83z1d9f(v=vs.85))
