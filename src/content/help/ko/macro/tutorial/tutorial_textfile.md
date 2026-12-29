# 파일을 열지 않고 읽고 쓰기 (튜토리얼) {{win}}

매크로는 EmEditor에서 열려 있지 않은 파일도 사용할 수 있습니다. 예를 들어 단어 목록을 읽거나 로그를 쓸 수 있습니다. 다음 매크로는 Windows의 개체를 사용하므로 JScript 엔진이 필요합니다.

## 파일을 읽으려면

다음 매크로는 UTF-8 파일의 텍스트를 커서 위치에 삽입합니다.

```javascript
#language = "JScript"
function readFile( strPath ) {
	stream = new ActiveXObject( "ADODB.Stream" );
	stream.Type = 2;
	stream.Charset = "utf-8";
	stream.Open();
	stream.LoadFromFile( strPath );
	str = stream.ReadText();
	stream.Close();
	return str;
}
document.write( readFile( "C:\\Test\\file.txt" ) );
```

다른 인코딩을 사용하려면 `utf-8` 대신 `windows-1252`나 `shift_jis`와 같은 인코딩의 이름을 씁니다.

줄을 하나씩 차례로 사용하려면 마지막 줄 대신 다음과 같이 씁니다.

```javascript
lines = readFile( "C:\\Test\\file.txt" ).split( /\r?\n/ );
for( i = 0; i < lines.length; i++ ) {
	if( lines[i] != "" ) {
		document.writeln( ( i + 1 ) + ": " + lines[i] );
	}
}
```

## 파일에 쓰려면

다음 매크로는 선택한 텍스트를 UTF-8 파일에 씁니다. 파일이 이미 있으면 덮어씁니다.

```javascript
#language = "JScript"
stream = new ActiveXObject( "ADODB.Stream" );
stream.Type = 2;
stream.Charset = "utf-8";
stream.Open();
stream.WriteText( document.selection.Text );
stream.SaveToFile( "C:\\Test\\selected.txt", 2 );
stream.Close();
```

이 파일에는 유니코드 서명(BOM)이 있습니다.

## 로그에 한 줄을 추가하려면

다음 매크로는 로그 파일에 시간과 문서의 이름을 추가합니다. 파일이 없으면 매크로가 파일을 만듭니다.

```javascript
#language = "JScript"
fso = new ActiveXObject( "Scripting.FileSystemObject" );
file = fso.OpenTextFile( "C:\\Test\\log.txt", 8, true, -1 );
file.WriteLine( new Date().toLocaleString() + "\t" + document.Name );
file.Close();
```

8은 파일의 끝에 쓴다는 뜻이고, -1은 UTF-16을 뜻합니다.

## 팁

- 파일이 있는지 확인하려면 [`FileExists` 메서드](../shell/file_exists)를 사용합니다.
- JavaScript에서는 경로의 백슬래시마다 `\\`로 씁니다.
- 바꿀 단어의 목록이 있으면 [TSV 파일을 가져올](../filters/import) 수도 있습니다.

## 참조

- [파일 열기, 만들기 및 저장 (튜토리얼)](tutorial_open_save)
- [파일 복사 (튜토리얼)](tutorial_copyfile)
