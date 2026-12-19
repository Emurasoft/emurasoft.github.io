# 獲取電腦使用者的名稱 (教學) {{win}}

要獲取電腦使用者的名稱，用 WshNetwork 物件的 UserName 屬性。

下面的範例演示了如何獲取目前的電腦使用者的名稱:

### \[JavaScript (JScript)\]

```javascript
WshNetwork = new ActiveXObject( "WScript.Network" );
alert( "User Name = " + WshNetwork.UserName );
```

### \[VBScript\]

```vbscript
Set WshNetwork = CreateObject( "WScript.Network" )
alert "User Name = " & WshNetwork.UserName
```

## 參考

[Microsoft MSDN Library: UserName Property](https://docs.microsoft.com/en-us/previous-versions/3fxhka75(v=vs.71))
