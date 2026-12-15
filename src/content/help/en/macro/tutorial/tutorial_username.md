# Get the Name of a Computer User (Tutorial) {{win}}

To get the name of a computer user, use the UserName Property of WshNetwork Object.

The following example demonstrates how to get the name of a current computer user:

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

## References

[Microsoft MSDN Library: UserName Property](https://docs.microsoft.com/en-us/previous-versions/3fxhka75(v=vs.71))
