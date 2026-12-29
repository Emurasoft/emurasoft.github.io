# Add 方法 (PopupMenu 对象)

添加一个新的项目到菜单末尾。

### \[JavaScript\]

```javascript
popupmenu.Add( strText, id[, flags] );
```

### \[VBScript\]

```vbscript
popupmenu.Add strText, id[, flags]
```

## 参数

`strText`

指定要显示的文本。如果 eeMenuSeparator 在 `flags` 参数中被设置，必须指定一个空字符串。

`id`

指定新菜单项目的标识符。Track 方法把标识符作为返回值。如果 eeMenuSeparator 在 `flags` 参数中被设置，必须指定 0。

`flags`

可选。指定项目的状态。能指定下列标志。

|     |     |
| --- | --- |
| eeMenuChecked | 把一个选中标记放在菜单项目旁。 |
| eeMenuGrayed | 禁用菜单项目并且让它变为灰色，这样就不能选择它。 |
| eeMenuSeparator | 画一条水平分隔线。这个标志不能与其他标志合用。 |

## 示例

### \[JavaScript\]

下面的示例显示一个菜单，其中包含两个菜单项和它们之间的分隔线。

```javascript
menu = CreatePopupMenu();
menu.Add( "Upper case", 1 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "Lower case", 2 );
result = menu.Track( eePosMouse );
if( result == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( result == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

## 版本

支持 EmEditor 5.00 或之后的版本。
