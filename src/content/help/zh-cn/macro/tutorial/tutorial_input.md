# 请求用户输入 (教程)

## 请求输入文本

[`prompt` 方法](../window/window_prompt)显示一个文本框。下面的宏要求输入一个单词，并显示它出现的次数：

```javascript
str = prompt( "要计数的单词：", document.selection.Text );
if( str != "" ) {
	n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
	alert( n );
}
```

如果用户点击 **取消**，此方法会返回空字符串。

## 提问

[`confirm` 方法](../window/window_confirm)显示 **确定** 和 **取消**，点击 **确定** 时返回 true：

```javascript
if( confirm( "要对所有行进行排序吗？" ) ) {
	document.Sort( "A+", 0 );
}
```

## 显示选项列表

[`PopupMenu` 对象](../popupmenu/index)在光标处显示菜单：

```javascript
menu = CreatePopupMenu();
menu.Add( "大写", 1 );
menu.Add( "小写", 2 );
n = menu.Track( 0 );
if( n == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( n == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

`Track` 方法返回所选菜单项的编号。如果用户没有选择任何菜单项，则返回 0。

## 请求选择文件

```javascript
strFile = editor.FileDialog( eeFileDialogOpen );
if( strFile != "" ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
```

有关如何指定标题和文件类型，请参阅 [`FileDialog` 方法](../editor/filedialog)。
