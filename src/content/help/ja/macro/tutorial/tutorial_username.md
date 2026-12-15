# コンピューターのユーザー名を取得する (チュートリアル) {{win}}

コンピューターのユーザー名を取得するには、WshNetwork オブジェクトの UserName プロパティを利用することができます。

この例では、現在のコンピューターのユーザー名を取得して表示します。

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

## 参考

[Microsoft MSDN Library: UserName Property](https://docs.microsoft.com/en-us/previous-versions/3fxhka75(v=vs.71))
