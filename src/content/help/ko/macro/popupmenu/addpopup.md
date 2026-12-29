# AddPopup 메서드 (PopupMenu 개체)

메뉴의 끝에 새 하위 메뉴를 추가합니다.

### \[JavaScript\]

```javascript
popupmenu.AddPopup( strText, submenu);
```

### \[VBScript\]

```vbscript
popupmenu.AddPopup strText, submenu
```

## 매개 변수

`strText`

표시할 텍스트를 지정합니다.

`submenu`

새 하위 메뉴로 표시할 별도의 [PopupMenu 개체](index)를 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 하위 메뉴가 있는 메뉴를 표시합니다.

```javascript
submenu = CreatePopupMenu();
submenu.Add( "Upper case", 1 );
submenu.Add( "Lower case", 2 );
menu = CreatePopupMenu();
menu.AddPopup( "Change case", submenu );
n = menu.Track( 0 );
if( n == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( n == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
