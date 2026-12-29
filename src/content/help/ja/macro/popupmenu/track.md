# Track メソッド (PopupMenu オブジェクト)

ポップアップ メニューを表示して、選択されたメニュー項目の ID を返します。

### \[JavaScript\]

```javascript
id = popupmenu.Track( [flags] );
```

### \[VBScript\]

```vbscript
id = popupmenu.Track( [flags] )
```

## パラメーター

`flags`

省略可能です。表示する位置を指定します。次の値を指定することができます。指定しない場合は、現在のカーソル位置に表示します。

|     |     |
| --- | --- |
| eePosMouse | 現在のマウス ポインターの位置にポップアップ メニューを表示します。 |

## 戻り値

選択されたメニュー項目の ID を返します。項目が選択されなかった場合は 0 を返します。

## 例

### \[JavaScript\]

次の例では、カーソル位置にメニューを表示し、選択された項目の文字列を表示します。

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

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
