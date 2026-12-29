# Track 메서드 (PopupMenu 개체)

팝업 메뉴를 표시하고 선택한 메뉴 항목의 식별자를 검색합니다.

### \[JavaScript\]

```javascript
id = popupmenu.Track( [flags] );
```

### \[VBScript\]

```vbscript
id = popupmenu.Track( [flags] )
```

## 매개 변수

`flags`

선택 사항입니다. 메뉴를 표시할 위치를 지정합니다. 다음 값을 지정할 수 있습니다. 지정하지 않으면 현재 커서 위치에 팝업 메뉴가 표시됩니다.

|  |  |
| --- | --- |
| eePosMouse | 현재 마우스 포인터 위치에 팝업 메뉴를 표시합니다. |

## 반환 값

선택한 메뉴 항목의 식별자를 반환하며, 항목을 선택하지 않으면 0을 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 커서 위치에 메뉴를 표시하고 선택한 항목의 텍스트를 표시합니다.

```javascript
menu = CreatePopupMenu();
menu.Add( "First", 1 );
menu.Add( "Second", 2, eeMenuChecked );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "Third", 3 );
n = menu.Track( 0 );
if( n != 0 ) {
	alert( menu.GetText( n ) );
}
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
