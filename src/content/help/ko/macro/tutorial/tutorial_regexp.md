# 정규식 사용 (튜토리얼)

정규식을 사용하려면 RegExp 개체를 사용합니다.

다음 예제 코드는 정규식을 사용하여 지정한 문자열이 전자 메일 주소인지 여부를 판단합니다.

### \[JavaScript\]

```javascript
str = "info@emurasoft.com";
re = new RegExp(
"^[\a-z0-9-]+(\\\.[\a-z0-9-]+)\*@[a-z0-9-]+(\\\.[a-z0-9-]+)\*(\\\.[a-z]{2,4})$", "i"
);
result = re.test( str );
if( result ) {
alert( "The email address is OK." );
}
else {
alert( "The email address is invalid." );
}
```

### \[VBScript\]

```vbscript
str = "info@emurasoft.com"
Set regEx = New RegExp
regEx.Pattern = "^[\a-z0-9-]+(\\.[\a-z0-9-]+)\*@[a-z0-9-]+(\\.[a-z0-9-]+)\*(\\.[a-z]{2,4})$"
regEx.IgnoreCase = True
result = regEx.Test( str )
If result Then
alert "The email address is OK."
Else
alert "The email address is invalid."
End If
```

## 참고 자료

[Microsoft MSDN 라이브러리: 정규식 개체 (JavaScript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)

[Microsoft MSDN 라이브러리: RegExp 개체 (VBScript)](https://docs.microsoft.com/en-us/previous-versions//yab2dx62(v=vs.85))
