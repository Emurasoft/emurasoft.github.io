# 각 줄 처리 (튜토리얼)

많은 매크로는 문서의 각 줄에 대해 같은 작업을 합니다. [`GetLines` 메서드](../document/getlines)는 줄 수를 반환하고, [`GetLine` 메서드](../document/getline)는 한 줄의 텍스트를 반환합니다. 첫 번째 줄은 1입니다.

다음 매크로는 비어 있지 않은 각 줄 앞에 번호를 넣습니다.

```javascript
nLines = document.GetLines();
list = [];
n = 0;
for( y = 1; y <= nLines; y++ ) {
	str = document.GetLine( y );
	if( str != "" ) {
		n++;
		str = n + ". " + str;
	}
	list.push( str );
}
document.selection.SelectAll();
document.selection.Text = list.join( "\r\n" );
```

이 매크로는 먼저 목록에 새 텍스트를 만든 다음 문서 전체를 한 번에 바꿉니다. 한 줄씩 차례로 변경하는 것보다 훨씬 빠릅니다. [매크로 속도 향상 (튜토리얼)](tutorial_speed)을 참조하십시오.

## 선택한 줄만 처리하려면

[`GetTopPointY`](../selection/selection_gettoppointy) 및 [`GetBottomPointY`](../selection/selection_getbottompointy) 메서드는 선택 영역의 첫 번째 줄과 마지막 줄을 반환합니다.

```javascript
yTop = document.selection.GetTopPointY( eePosLogical );
yBottom = document.selection.GetBottomPointY( eePosLogical );
nChars = 0;
for( y = yTop; y <= yBottom; y++ ) {
	nChars += document.GetLine( y ).length;
}
alert( ( yBottom - yTop + 1 ) + "줄, " + nChars + "자" );
```

## 한 줄만 변경하려면

```javascript
y = document.selection.GetActivePointY( eePosLogical );
document.selection.SetActivePoint( eePosLogical, 1, y );
document.selection.EndOfLine( true, eeLineLogical );
document.selection.Text = document.selection.Text.toUpperCase();
```

이 매크로는 커서가 있는 줄을 개행 문자 없이 선택하고 글자를 대문자로 변경합니다.

## 팁

[정규식](../../howto/search/search_regexp)으로 할 수 있는 작업이면 루프 대신 [`Replace` 메서드](../selection/selection_replace)를 사용하십시오. 다음 코드는 각 줄 앞에 "- "를 넣습니다.

```javascript
document.selection.Replace( "^", "- ", eeReplaceAll | eeFindReplaceRegExp );
```
