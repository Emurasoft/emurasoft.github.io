# 폴더의 모든 파일 처리 (튜토리얼) {{win}}

많은 파일에서 문자열을 바꾸려면 [`ReplaceInFiles` 메서드](tutorial_replace_in_files)를 사용합니다. 각 파일에 더 많은 작업이 필요하면 파일을 하나씩 차례로 엽니다. 다음 매크로는 폴더에 있는 모든 텍스트 파일에서 모든 줄 끝의 공백과 탭을 삭제합니다.

```javascript
#language = "JScript"
editor.NewFile();
document.write( "변경된 파일:\r\n" );
docList = document;

fso = new ActiveXObject( "Scripting.FileSystemObject" );
folder = fso.GetFolder( "C:\\Test" );
files = new Enumerator( folder.Files );
strList = "";
for( ; !files.atEnd(); files.moveNext() ) {
	strPath = files.item().Path;
	if( /\.txt$/i.test( strPath ) ) {
		editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
		document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
		if( !document.Saved ) {
			document.Save( document.FullName );
			strList += strPath + "\r\n";
		}
		document.Close();
	}
}
docList.Activate();
document.write( strList );
```

- 처음에 만드는 새 문서에는 변경된 파일의 목록이 표시됩니다. 매크로가 마지막 문서를 닫으면 EmEditor가 종료될 수 있는데, 이 문서가 있으면 EmEditor가 열린 상태로 유지됩니다.
- 매크로가 문서를 변경하면 [`Saved` 속성](../document/document_saved)이 false가 되므로, 변경된 파일만 저장됩니다.
- `folder.SubFolders`에는 이 폴더의 하위 폴더가 들어 있습니다.

많은 파일에 대해 매크로를 실행하기 전에 폴더의 복사본을 만드십시오. 파일을 닫은 후에는 변경 내용을 실행 취소할 수 없습니다.
