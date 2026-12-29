# GetText 方法 (PopupMenu 物件)

檢索由識別碼指定的功能表項目的文字字串。

### \[JavaScript\]

```javascript
strText = popupmenu.GetText( id );
```

### \[VBScript\]

```vbscript
strText = popupmenu.GetText( id )
```

## 參數

`id`

指定功能表項目的整數識別碼，該識別碼由 [Add 方法](add) 指定。

## 備註

如果沒有功能表項目具有該識別碼，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會顯示項目的文字。

```javascript
menu = CreatePopupMenu();
menu.Add( "Red", 1 );
menu.Add( "Blue", 2 );
alert( menu.GetText( 2 ) );
```

## 版本

支援 EmEditor 5.00 或之後的版本。
