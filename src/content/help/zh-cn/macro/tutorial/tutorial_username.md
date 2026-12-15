# 获取电脑用户的名称 (教程) {{win}}

要获取电脑用户的名称，用 WshNetwork 对象的 UserName 属性。

下面的示例演示了如何获取当前电脑用户的名称:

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
