# CreatePopupMenu 方法 (Window 对象)

创建一个弹出菜单。

### \[JavaScript\]

```javascript
popupmenu = CreatePopupMenu();
```

### \[VBScript\]

```vbscript
Set popupmenu = CreatePopupMenu
```

## 返回值

返回一个新创建的 PopupMenu 对象。

## 示例

### \[JavaScript\]

下面的示例显示包含两个菜单项的菜单，并显示所选菜单项的编号。

```javascript
menu = CreatePopupMenu();
menu.Add( "Copy the path", 1 );
menu.Add( "Copy the name", 2 );
n = menu.Track( 0 );
if( n != 0 ) {
	alert( n );
}
```

## 版本

支持 EmEditor 5.00 或之后的版本。
