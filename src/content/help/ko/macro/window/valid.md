# Valid 속성 (Window 개체)

창 핸들이 유효한지 여부를 반환합니다.

### \[JavaScript\]

```javascript
b = wnd.Valid;
```

### \[VBScript\]

```vbscript
b = wnd.Valid
```

## 예시

### \[JavaScript\]

다음 예시는 창이 아직 있는지 확인합니다.

```javascript
wnd = shell.FindWindow( "EmEditorMainFrame3", "" );
Sleep( 1000 );
if( wnd && wnd.Valid ) {
	alert( "The window is still open." );
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
