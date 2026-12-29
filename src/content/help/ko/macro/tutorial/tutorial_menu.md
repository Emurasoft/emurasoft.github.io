# 메뉴 표시 (튜토리얼)

매크로는 메뉴를 표시하고 사용자가 선택한 작업을 할 수 있습니다. 이렇게 하면 도구 모음 버튼 하나나 바로 가기 키 하나로 여러 기능을 사용할 수 있습니다.

다음 매크로는 선택한 텍스트의 앞뒤에 기호를 넣습니다.

```javascript
menu = CreatePopupMenu();
menu.Add( "\"따옴표\"", 1 );
menu.Add( "(괄호)", 2 );
menu.Add( "[대괄호]", 3 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "공백 제거", 4 );
n = menu.Track( 0 );

str = document.selection.Text;
switch( n ) {
case 1:
	document.selection.Text = "\"" + str + "\"";
	break;
case 2:
	document.selection.Text = "(" + str + ")";
	break;
case 3:
	document.selection.Text = "[" + str + "]";
	break;
case 4:
	document.selection.Text = str.replace( / /g, "" );
	break;
}
```

- [`Add`](../popupmenu/add)의 두 번째 매개 변수는 항목의 번호입니다. 항목마다 다른 번호를 사용하고 0은 사용하지 마십시오.
- [`Track`](../popupmenu/track)은 커서 위치에 메뉴를 표시하고 선택한 항목의 번호를 반환합니다. 사용자가 **Esc** 키를 누르면 0을 반환합니다. 마우스 포인터 위치에 메뉴를 표시하려면 `menu.Track( eePosMouse )`를 사용합니다.
- 항목을 회색으로 표시하려면 `eeMenuGrayed`를 추가합니다. 확인 표시를 하려면 `eeMenuChecked`를 추가합니다.
- 메뉴 안에 다른 메뉴를 넣으려면 [`AddPopup`](../popupmenu/addpopup)을 사용합니다.

## 문서의 내용으로 메뉴를 만들려면

다음 매크로는 Markdown 문서의 모든 제목을 표시하고 선택한 제목으로 이동합니다.

```javascript
menu = CreatePopupMenu();
nLines = document.GetLines();
n = 0;
for( y = 1; y <= nLines && n < 50; y++ ) {
	str = document.GetLine( y );
	if( /^#+ /.test( str ) ) {
		menu.Add( str, y );
		n++;
	}
}
if( n > 0 ) {
	y = menu.Track( 0 );
	if( y != 0 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
	}
}
```

각 항목의 번호는 해당 줄의 번호입니다.
