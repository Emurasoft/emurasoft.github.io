# 레지스트리 조작 (튜토리얼)

레지스트리를 조작하려면 WshShell 개체의 RegRead 메서드, RegWrite 메서드, RegDelete 메서드를 사용합니다.

다음 예제 코드는 실행 중인 매크로의 파일 이름을 레지스트리에서 읽어 표시합니다.

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
str = WshShell.RegRead( "HKCU\\\\Software\\\\EmSoft\\\\EmEditor v3\\\\Common\\\\MacroFile");
alert( str );
```

### \[VBScript\]

```vbscript
Set WshShell = CreateObject( "WScript.Shell" )
str = WshShell.RegRead( "HKCU\\Software\\EmSoft\\EmEditor v3\\Common\\MacroFile" )
alert str
```

## 팁:

JavaScript에서 문자열 안에 백슬래시 "\\"를 포함하려면 그 앞에 백슬래시를 하나 더 붙여 "\\\\"와 같이 써야 합니다.

## 참고 자료

[Microsoft MSDN 라이브러리: RegRead 메서드](https://docs.microsoft.com/en-us/previous-versions//x05fawxd(v=vs.85))
