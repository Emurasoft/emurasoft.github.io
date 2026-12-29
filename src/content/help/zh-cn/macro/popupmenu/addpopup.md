# AddPopup 方法 (PopupMenu 对象)

添加一个新的子菜单到菜单末尾。

### \[JavaScript\]

```javascript
popupmenu.AddPopup( strText, submenu);
```

### \[VBScript\]

```vbscript
popupmenu.AddPopup strText, submenu
```

## 参数

`strText`

指定要显示的文本。

`submenu`

指定另一个 [PopupMenu 对象](index)，作为新的子菜单显示。

## 示例

### \[JavaScript\]

下面的示例显示带有子菜单的菜单。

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

支持 EmEditor 5.00 或之后的版本。
