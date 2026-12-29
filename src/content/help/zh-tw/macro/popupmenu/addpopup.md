# AddPopup 方法 (PopupMenu 物件)

新增一個新的子功能表到功能表末尾。

### \[JavaScript\]

```javascript
popupmenu.AddPopup( strText, submenu);
```

### \[VBScript\]

```vbscript
popupmenu.AddPopup strText, submenu
```

## 參數

`strText`

指定要顯示的文字。

`submenu`

指定另一個 [PopupMenu 物件](index)，作為新的子功能表顯示。

## 範例

### \[JavaScript\]

以下範例會顯示包含子功能表的功能表。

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

## 版本

支援 EmEditor 5.00 或之後的版本。
