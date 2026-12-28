# CreatePopupMenu 메서드 (Window 개체)

팝업 메뉴를 만듭니다.

### \[JavaScript\]

```javascript
popupmenu = CreatePopupMenu();
```

### \[VBScript\]

```vbscript
Set popupmenu = CreatePopupMenu
```

## 반환 값

새로 만든 PopupMenu 개체를 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 항목이 두 개인 메뉴를 표시하고 선택한 항목의 번호를 표시합니다.

```javascript
menu = CreatePopupMenu();
menu.Add( "Copy the path", 1 );
menu.Add( "Copy the name", 2 );
n = menu.Track( 0 );
if( n != 0 ) {
	alert( n );
}
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
