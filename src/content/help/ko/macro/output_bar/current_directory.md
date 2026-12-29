# CurrentDirectory 속성 (OutputBar 개체)

출력 모음의 현재 디렉터리를 설정합니다. 이 정보는 현재 디렉터리에서만 이동할 수 있는 상대 경로가 텍스트에 포함된 경우에 필요합니다.

### \[JavaScript\]

```javascript
OutputBar.CurrentDirectory = szCurrDir;
```

### \[VBScript\]

```vbscript
OutputBar.CurrentDirectory = szCurrDir
```

## 예시

### \[JavaScript\]

다음 예시는 "apple"이 포함된 줄의 목록을 표시합니다. 출력 모음에서 줄을 두 번 클릭하면 파일의 해당 줄로 이동합니다. 파일 이름에 폴더가 없으므로 매크로에서 문서의 폴더를 설정합니다.

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.CurrentDirectory = document.Path;
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		OutputBar.writeln( document.Name + "(" + y + ")" );
	}
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
