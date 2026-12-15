# 개체 만들기 (튜토리얼) {{win}}

이 섹션에서는 Windows에서 사용할 수 있는 다른 개체를 사용하는 편리한 방법을 소개합니다. 개체를 사용하려면 JavaScript(JScript)에서는 ActiveXObject 개체를, VBScript에서는 CreateObject 함수를 사용합니다. JavaScript(V8)는 이 방법을 지원하지 않습니다.

다음 예시는 WScript.Shell 개체를 사용하여 현재 디렉터리를 표시합니다.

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

## 참고 자료

[ActiveXObject 개체 (JavaScript)](https://docs.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/7sw4ddf8%28v=vs.84%29)

[Microsoft MSDN 라이브러리: CreateObject 함수 (VBScript)](https://docs.microsoft.com/en-us/previous-versions//dcw63t7z%28v=vs.85%29)
