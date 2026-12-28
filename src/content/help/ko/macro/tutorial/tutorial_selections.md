# 여러 선택 영역 사용 (튜토리얼)

EmEditor에서는 동시에 [여러 곳을 선택](../../howto/edit/edit_multiple)할 수 있습니다. 매크로는 여러 선택 영역을 만들고, 읽고, 한 번에 모두 변경할 수 있습니다.

다음 매크로는 대문자로 시작하는 모든 단어를 선택하고 대문자로 변경합니다.

```javascript
document.selection.Find( "\\b[A-Z]\\w+", eeFindSelectAll | eeFindReplaceRegExp | eeFindReplaceCase );
document.selection.ChangeCase( eeCaseUpperCase );
```

[`Count` 속성](../selection/selection_count)은 선택 영역의 수를 반환합니다. 일반 선택 영역만 있으면 0을 반환합니다. 선택 영역이 두 개 이상이면 [`Text` 속성](../selection/selection_text)은 모든 선택 영역의 텍스트를 한 줄에 하나씩 반환합니다.

```javascript
if( document.selection.Count > 1 ) {
	list = document.selection.Text.split( "\r\n" );
	alert( list[0] );
}
```

## 세로 선택

다음 매크로는 처음 네 줄에서 열 1부터 열 3까지 선택하고 삭제합니다.

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 1 );
document.selection.Mode = eeModeBox;
document.selection.SetActivePoint( eePosLogical, 4, 4, true );
document.selection.Delete();
```

[`Mode` 속성](../selection/selection_mode)은 선택 영역의 종류를 변경합니다. [문서의 일부를 선택하려면](../../howto/edit/edit_select)도 참조하십시오.
