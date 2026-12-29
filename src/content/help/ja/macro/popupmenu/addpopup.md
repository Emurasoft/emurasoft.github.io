# AddPopup メソッド (PopupMenu オブジェクト)

サブ メニューを追加します。

### \[JavaScript\]

```javascript
popupmenu.AddPopup( strText, submenu);
```

### \[VBScript\]

```vbscript
popupmenu.AddPopup strText, submenu
```

## パラメーター

`strText`

表示する文字列を指定します。

`submenu`

サブ メニューとして表示したい別の [PopupMenu オブジェクト](index) を指定します。

## 例

### \[JavaScript\]

次の例では、サブメニューのあるメニューを表示します。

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

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
