# GetKeyState 메서드 (Shell 개체)

지정한 가상 키의 상태를 검색합니다.

### \[JavaScript\]

```javascript
nStatus = shell.GetKeyState( nVirtKey );
```

### \[VBScript\]

```vbscript
nStatus = shell.GetKeyState( nVirtKey )
```

## 매개 변수

`nVirtKey`

가상 키입니다. 원하는 가상 키가 문자 또는 숫자(A~Z, a~z 또는 0~9)이면 nVirtKey를 해당 문자의 ASCII 값으로 설정해야 합니다. 다른 키의 경우 [가상 키 코드](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)여야 합니다.

## 예시

### \[JavaScript\]

```javascript
nStatus = shell.GetKeyState( 0x11 );  // CTRL key
if( nStatus < 0 ) {
   alert( "the CTRL key is pressed" );
}
```

### \[VBScript\]

```vbscript
nStatus = shell.GetKeyState( &H11 )  // CTRL key
If nStatus < 0 Then
   alert "the CTRL key is pressed"
End If
```

## 반환 값

키가 눌려 있으면 음수 값입니다. 하위 비트가 1이면 키가 토글된 상태입니다(예: CAPS LOCK 키).

## 버전

EmEditor Professional 버전 24.2 이상에서 지원됩니다.
