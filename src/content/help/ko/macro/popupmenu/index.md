# PopupMenu 개체

이 개체는 매크로가 표시하는 메뉴입니다. 이 개체를 만들려면 [`CreatePopupMenu` 메서드](../window/createpopupmenu)를 사용합니다. [입력 요청 (튜토리얼)](../tutorial/tutorial_input)도 참조하십시오.

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Add`](add) | 메뉴의 끝에 새 항목을 추가합니다. |
| [`AddPopup`](addpopup) | 메뉴의 끝에 새 하위 메뉴를 추가합니다. |
| [`GetText`](gettext) | 식별자로 지정한 메뉴 항목의 텍스트 문자열을 검색합니다. |
| [`MsgBox`](msgbox) | 개체가 제공하는 정보를 바탕으로 대화 상자를 표시하고, 선택한 버튼, 라디오 단추 또는 명령 링크의 식별자를 검색합니다. |
| [`Track`](track) | 팝업 메뉴를 표시하고 선택한 메뉴 항목의 식별자를 검색합니다. |

## 예시

### \[JavaScript\]

```javascript
menu = CreatePopupMenu();
submenu = CreatePopupMenu();
menu.Add( "menu 1", 1 );
menu.Add( "menu 2", 2, eeMenuGrayed );
menu.Add( "", 0, eeMenuSeparator );
submenu.Add( "menu 11", 11 );
submenu.Add( "menu 12", 12 );
menu.AddPopup( "more", submenu );
result = menu.Track( 0 );
if( result != 0 ) {
alert( menu.GetText( result ) );
}
```

### \[VBScript\]

```vbscript
Set menu = CreatePopupMenu
Set submenu = CreatePopupMenu
menu.Add "menu 1", 1
menu.Add "menu 2", 2, eeMenuGrayed
menu.Add "", 0, eeMenuSeparator
submenu.Add "menu 11", 11
submenu.Add "menu 12", 12
menu.AddPopup "more", submenu
result = menu.Track( 0 )
If result <> 0 Then
alert menu.GetText( result )
End If
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
add
addpopup
gettext
msgbox
track
```
