# CreatePopupMenu メソッド (Window オブジェクト)

ポップアップ メニューを作成します。

### \[JavaScript\]

```javascript
popupmenu = CreatePopupMenu();
```

### \[VBScript\]

```vbscript
Set popupmenu = CreatePopupMenu
```

## 戻り値

新しく作成した [PopupMenu オブジェクト](../popupmenu/index) を返します。

## 例

### \[JavaScript\]

次の例では、2 つの項目を含むメニューを表示し、選択された項目の番号を表示します。

```javascript
menu = CreatePopupMenu();
menu.Add( "Copy the path", 1 );
menu.Add( "Copy the name", 2 );
n = menu.Track( 0 );
if( n != 0 ) {
	alert( n );
}
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
