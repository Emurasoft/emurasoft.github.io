# 外部のアプリケーションを実行する (チュートリアル) {{win}}

外部アプリケーションを実行するには、WshShell オブジェクトの Run メソッドを利用することができます。

この例では、電卓を実行して、1+2= という計算を実行します。

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
WshShell.Run( "calc.exe" );
Sleep( 1000 );
wnd = shell.FindWindow( "", "電卓" );
wnd.SetForeground();
shell.SendKeys( "1" );
Sleep( 100 );
shell.SendKeys( "{+}" );
Sleep( 100 );
shell.SendKeys( "2" );
Sleep( 100 );
shell.SendKeys( "=" );
```

### \[JavaScript (V8)\]

```javascript
shell.Run( "calc.exe" );
Sleep( 1000 );
wnd = shell.FindWindow( "", "電卓" );
wnd.SetForeground();
shell.SendKeys( "1" );
Sleep( 100 );
shell.SendKeys( "{+}" );
Sleep( 100 );
shell.SendKeys( "2" );
Sleep( 100 );
shell.SendKeys( "=" );
```

### \[VBScript\]

```vbscript
Set WshShell = CreateObject( "WScript.Shell" )
WshShell.Run "calc.exe"
Sleep 1000
Set wnd = shell.FindWindow( "", "電卓" )
wnd.SetForeground
shell.SendKeys "1"
Sleep 100
shell.SendKeys "{+}"
Sleep 100
shell.SendKeys "2"
Sleep 100
shell.SendKeys "="
```

## 参考

[Microsoft MSDN Library: Run Method](https://docs.microsoft.com/en-us/previous-versions//d5fk67ky(v=vs.85))
