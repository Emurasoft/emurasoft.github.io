# 메시지 상자 표시 (튜토리얼) {{win}}

메시지 상자에 간단한 텍스트를 표시하려면 [alert 메서드](../window/window_alert) 또는 [confirm 메서드](../window/window_confirm)를 사용할 수 있습니다. 하지만 alert 메서드는 확인 버튼만 표시하고, confirm 메서드는 확인 및 취소 버튼만 표시합니다. 메시지 상자에 더 복잡한 텍스트를 표시하려면 WshShell 개체의 Popup 메서드를 사용하십시오.

다음 예제 코드는 Continue? 텍스트와 예, 아니요, 취소 버튼을 표시합니다. 변수 n에는 예 버튼을 선택하면 6, 아니요 버튼을 선택하면 7, 취소 버튼을 선택하면 2가 할당됩니다.

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
n = WshShell.Popup( "Continue?", 0, "EmEditor", 3 );
```

### \[VBScript\]

```vbscript
Set WshShell = CreateObject( "WScript.Shell" )
n = WshShell.Popup( "Continue?", 0, "EmEditor", 3 )
```

## 참고 자료

[Microsoft MSDN 라이브러리: Popup 메서드](https://docs.microsoft.com/en-us/previous-versions//x83z1d9f(v=vs.85))
