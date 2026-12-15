# 컴퓨터 사용자 이름 가져오기 (튜토리얼) {{win}}

컴퓨터 사용자의 이름을 가져오려면 WshNetwork 개체의 UserName 속성을 사용합니다.

다음 예시는 현재 컴퓨터 사용자의 이름을 가져오는 방법을 보여 줍니다.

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

## 참고 자료

[Microsoft MSDN 라이브러리: UserName 속성](https://docs.microsoft.com/en-us/previous-versions/3fxhka75(v=vs.71))
