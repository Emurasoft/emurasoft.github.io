# 외부 응용 프로그램 실행 (튜토리얼) {{win}}

외부 응용 프로그램을 실행하려면 WshShell 개체의 Run 메서드를 사용합니다.

다음 예제 코드는 Windows 계산기를 실행하고 키 입력을 보내 1+2=라는 간단한 계산을 수행합니다.

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
WshShell.Run( "calc.exe" );
Sleep( 1000 );
wnd = shell.FindWindow( "", "Calculator" );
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
wnd = shell.FindWindow( "", "Calculator" );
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
Set wnd = shell.FindWindow( "", "Calculator" )
wnd.SetForeground
shell.SendKeys "1"
Sleep 100
shell.SendKeys "{+}"
Sleep 100
shell.SendKeys "2"
Sleep 100
shell.SendKeys "="
```

## 참고 자료

[Microsoft MSDN 라이브러리: Run 메서드](https://docs.microsoft.com/en-us/previous-versions//d5fk67ky(v=vs.85))
