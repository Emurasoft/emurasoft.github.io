# 인코딩 또는 개행 문자 변경 (튜토리얼)

## 인코딩을 변경하려면

[`Encoding` 속성](../document/document_encoding)을 설정하고 문서를 저장합니다.

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( document.FullName );
```

[`UnicodeSignature`](../document/document_unicodesignature)는 UTF-8의 BOM을 추가하거나 제거합니다. 다른 인코딩은 [인코딩 상수 (상수)](../const/const_encoding)를 참조하십시오.

## 개행 문자를 변경하려면

다음 명령은 문서의 모든 개행 문자를 변경하고 문서를 저장합니다.

| 개행 문자 | 매크로의 줄 |
| --- | --- |
| CR+LF (Windows) | `editor.ExecuteCommandByID( 4105 );` |
| LF (UNIX, Mac) | `editor.ExecuteCommandByID( 4107 );` |

다음 매크로는 필요한 경우에만 문서의 개행 문자를 LF로 변경합니다.

```javascript
if( document.NewlineCode != eeLfOnly ) {
	editor.ExecuteCommandByID( 4107 );   // LF로 저장
}
```

## 폴더의 모든 파일을 변경하려면 {{win}}

다음 매크로는 폴더의 각 텍스트 파일을 열고 개행 문자가 LF인 UTF-8로 저장합니다. 먼저 폴더의 복사본을 만드십시오.

```javascript
#language = "JScript"
fso = new ActiveXObject( "Scripting.FileSystemObject" );
files = new Enumerator( fso.GetFolder( "C:\\Test" ).Files );
n = 0;
for( ; !files.atEnd(); files.moveNext() ) {
	strPath = files.item().Path;
	if( !/\.txt$/i.test( strPath ) ) {
		continue;
	}
	editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
	document.Encoding = eeEncodingUTF8;
	document.UnicodeSignature = false;
	document.Save( strPath );
	if( document.NewlineCode != eeLfOnly ) {
		editor.ExecuteCommandByID( 4107 );   // LF로 저장
	}
	document.close();
	n++;
}
alert( "파일: " + n + "개" );
```

파일을 열 때 EmEditor가 원래 인코딩을 알아야 합니다. 파일의 텍스트가 올바르게 표시되지 않으면 `editor.OpenFile( strPath, eeEncodingShiftJIS, eeOpenAllowNewWindow );`와 같이 [`OpenFile`](../editor/editor_openfile)의 두 번째 매개 변수에 인코딩을 지정하십시오.

## 참조

- [파일의 인코딩을 변경하려면](../../howto/file/file_encoding)
- [개행 문자를 지정하려면](../../howto/search/search_nl)
- [폴더의 모든 파일 처리 (튜토리얼)](tutorial_folder)
