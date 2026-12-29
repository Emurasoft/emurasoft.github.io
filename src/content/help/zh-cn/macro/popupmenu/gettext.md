# GetText 方法 (PopupMenu 对象)

检索由标识符指定的菜单项目的文本字符串。

### \[JavaScript\]

```javascript
strText = popupmenu.GetText( id );
```

### \[VBScript\]

```vbscript
strText = popupmenu.GetText( id )
```

## 参数

`id`

指定菜单项目的整数标识符，该标识符由 [Add 方法](add) 指定。

## 备注

如果没有菜单项目具有该标识符，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例显示菜单项的文本。

```javascript
menu = CreatePopupMenu();
menu.Add( "Red", 1 );
menu.Add( "Blue", 2 );
alert( menu.GetText( 2 ) );
```

## 版本

支持 EmEditor 5.00 或之后的版本。
