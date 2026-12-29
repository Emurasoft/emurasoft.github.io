# 매크로에서 파일 검색 (튜토리얼)

[`FindInFiles` 메서드](../editor/editor_findinfiles)는 폴더의 파일을 검색합니다. 다음 매크로는 폴더와 그 하위 폴더의 텍스트 파일을 검색하고 결과 목록을 출력 모음에 표시합니다.

```javascript
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
status = n + "개 줄";
```

목록의 줄을 두 번 클릭하면 파일이 열립니다.

- 확장자가 다른 파일도 검색하려면 `"C:\\Test\\*.txt;*.log"`와 같이 세미콜론으로 구분하여 씁니다.
- 각 파일의 인코딩을 감지하려면 `eeOpenDetectUTF8` 또는 `eeOpenDetectAll`을 추가합니다.
- 결과가 1,000개가 되면 중지하도록 하려면 마지막 매개 변수에 제한 값을 씁니다.

## 결과를 새 문서에 표시하려면

`eeFindOutput`을 지정하지 않으면 현재 문서의 내용이 결과로 바뀝니다. 먼저 새 문서를 만드십시오. 다음 매크로는 파일 이름 없이 모든 전자 메일 주소의 목록을 만듭니다.

```javascript
editor.NewFile();
editor.FindInFiles( "[\\w.+-]+@[\\w-]+\\.[\\w.]+", "C:\\Test\\*.txt", eeFindRecursive | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 매크로에서 목록을 사용하려면

`eeFindFileNamesOnly`를 지정하면 결과의 각 줄은 파일의 경로와 콜론이 됩니다. 다음 매크로는 콜론을 제거하고 목록의 첫 번째 파일을 엽니다.

```javascript
editor.NewFile();
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindFileNamesOnly );
if( n > 0 ) {
	strPath = document.GetLine( 1 ).replace( /:\s*$/, "" );
	editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
}
```

## 참조

- [파일에서 문자열을 찾으려면](../../howto/search/search_grep)
- [파일 내 바꾸기 (튜토리얼)](tutorial_replace_in_files)
