# Track 方法 (PopupMenu 物件)

顯示快顯功能表，檢索所選功能表項的識別碼。

### \[JavaScript\]

```javascript
id = popupmenu.Track( [flags] );
```

### \[VBScript\]

```vbscript
id = popupmenu.Track( [flags] )
```

## 參數

`flags`

選用。指定功能表要顯示的位置。能指定下列值。如果不指定，快顯功能表會在目前游標位置處顯示。

|     |     |
| --- | --- |
| eePosMouse | 在目前滑鼠指標位置處顯示快顯功能表。 |

## 返回值

返回所選功能表項目的識別碼；如果未選擇任何項目，則返回 0。

## 範例

### \[JavaScript\]

以下範例會在游標處顯示功能表，並顯示所選項目的文字。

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

## 版本

支援 EmEditor 5.00 或之後的版本。
