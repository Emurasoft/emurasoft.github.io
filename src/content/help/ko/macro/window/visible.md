# Visible 속성 (Window 개체)

창이 표시되는지 여부를 반환합니다.

### \[JavaScript\]

```javascript
b = wnd.Visible;
```

### \[VBScript\]

```vbscript
b = wnd.Visible
```

## 예시

### \[JavaScript\]

다음 예시는 모든 프로그램에서 표시되어 있는 창의 제목을 출력 모음에 표시합니다.

```javascript
OutputBar.Visible = true;
wnds = shell.windows;
for( i = 1; i <= wnds.Count; i++ ) {
	wnd = wnds.Item( i );
	if( wnd.Visible && wnd.Caption != "" ) {
		OutputBar.writeln( wnd.Caption );
	}
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
