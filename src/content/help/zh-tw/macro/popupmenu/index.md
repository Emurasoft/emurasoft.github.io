# PopupMenu 物件

此物件是巨集所顯示的功能表。若要建立此物件，請使用 [`CreatePopupMenu` 方法](../window/createpopupmenu)。另請參閱[要求輸入 (教學)](../tutorial/tutorial_input)。

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Add`](add) | 新增一個新的項目到功能表末尾。 |
| [`AddPopup`](addpopup) | 新增一個新的子功能表到功能表末尾。 |
| [`GetText`](gettext) | 檢索由識別碼指定的功能表項目的文字字串。 |
| [`MsgBox`](msgbox) | 根據物件提供的資訊顯示對話方塊，並檢索所選按鈕、選項按鈕或命令連結的識別碼。 |
| [`Track`](track) | 顯示快顯功能表，檢索所選功能表項的識別碼。 |

## 範例

### \[JavaScript\]

```javascript
menu = CreatePopupMenu();
submenu = CreatePopupMenu();
menu.Add( "menu 1", 1 );
menu.Add( "menu 2", 2, eeMenuGrayed );
menu.Add( "", 0, eeMenuSeparator );
submenu.Add( "menu 11", 11 );
submenu.Add( "menu 12", 12 );
menu.AddPopup( "more", submenu );
result = menu.Track( 0 );
if( result != 0 ) {
alert( menu.GetText( result ) );
}
```

### \[VBScript\]

```vbscript
Set menu = CreatePopupMenu
Set submenu = CreatePopupMenu
menu.Add "menu 1", 1
menu.Add "menu 2", 2, eeMenuGrayed
menu.Add "", 0, eeMenuSeparator
submenu.Add "menu 11", 11
submenu.Add "menu 12", 12
menu.AddPopup "more", submenu
result = menu.Track( 0 )
If result <> 0 Then
alert menu.GetText( result )
End If
```

## 版本

支援 EmEditor 5.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
add
addpopup
gettext
msgbox
track
```
