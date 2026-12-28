# CreatePopupMenu 方法 (Window 物件)

建立一個快顯功能表。

### \[JavaScript\]

```javascript
popupmenu = CreatePopupMenu();
```

### \[VBScript\]

```vbscript
Set popupmenu = CreatePopupMenu
```

## 返回值

返回一個新建立的 PopupMenu 物件。

## 範例

### \[JavaScript\]

以下範例會顯示包含兩個項目的功能表，並顯示所選項目的編號。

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

支援 EmEditor 5.00 或之後的版本。
