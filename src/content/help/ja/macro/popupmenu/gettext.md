# GetText メソッド (PopupMenu オブジェクト)

指定する ID に対するテキストを取得します。

### \[JavaScript\]

```javascript
strText = popupmenu.GetText( id );
```

### \[VBScript\]

```vbscript
strText = popupmenu.GetText( id )
```

## パラメーター

`id`

[Add メソッド](add) で指定した ID を整数で指定します。

## 解説

その ID を持つメニュー項目がない場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、項目の文字列を表示します。

```javascript
menu = CreatePopupMenu();
menu.Add( "Red", 1 );
menu.Add( "Blue", 2 );
alert( menu.GetText( 2 ) );
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
