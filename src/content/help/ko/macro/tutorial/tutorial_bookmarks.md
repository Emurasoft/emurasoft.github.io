# 매크로에서 책갈피 사용 (튜토리얼)

매크로로 나중에 확인할 줄을 표시할 수 있습니다. 다음 매크로는 "TODO"가 있는 각 줄에 책갈피를 설정하고 첫 번째 책갈피로 이동합니다.

```javascript
nLines = document.GetLines();
yFirst = 0;
for( y = 1; y <= nLines; y++ ) {
	if( document.GetLine( y ).indexOf( "TODO" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.SetBookmark();
		if( yFirst == 0 ) {
			yFirst = y;
		}
	}
}
if( yFirst != 0 ) {
	document.selection.SetActivePoint( eePosLogical, 1, yFirst );
}
status = "책갈피: " + document.BookmarkCount + "개";
```

다음 책갈피로 이동하려면 **F2** 키를 누릅니다. [책갈피를 사용하려면](../../howto/edit/edit_bookmark)을 참조하십시오.

문자열을 찾기만 하면 되는 경우에는 다음 한 줄로 같은 작업을 훨씬 빠르게 할 수 있습니다.

```javascript
document.selection.Find( "TODO", eeFindBookmark );
```

## 책갈피된 줄을 처리하려면

다음 명령에는 해당하는 메서드가 없습니다. ID로 실행하십시오.

| 명령 | 매크로의 줄 |
| --- | --- |
| [**책갈피된 줄을 새 파일로 추출**](../../cmd/bookmarks/bookmark_extract) | `editor.ExecuteCommandByID( 4590 );` |
| [**책갈피된 줄 삭제**](../../cmd/bookmarks/bookmark_delete) | `editor.ExecuteCommandByID( 4589 );` |
| [**책갈피된 줄 복사**](../../cmd/bookmarks/bookmark_copy) | `editor.ExecuteCommandByID( 3853 );` |
| [**책갈피 반전**](../../cmd/bookmarks/bookmark_invert) | `editor.ExecuteCommandByID( 4588 );` |
| [**모든 책갈피 지우기**](../../cmd/bookmarks/bookmark_clear) | `editor.ExecuteCommandByID( 4323 );` |

예를 들어 다음 매크로는 "TODO"가 없는 모든 줄을 삭제합니다.

```javascript
editor.ExecuteCommandByID( 4323 );   // 모든 책갈피 지우기
document.selection.Find( "TODO", eeFindBookmark );
if( document.BookmarkCount > 0 ) {
	editor.ExecuteCommandByID( 4588 );   // 책갈피 반전
	editor.ExecuteCommandByID( 4589 );   // 책갈피된 줄 삭제
}
```
