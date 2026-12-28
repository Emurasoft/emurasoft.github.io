# 要求輸入 (教學)

## 要求輸入文字

[`prompt` 方法](../window/window_prompt)會顯示文字方塊。此巨集會要求輸入單字，並顯示該單字出現的次數：

```javascript
str = prompt( "要計算次數的單字：", document.selection.Text );
if( str != "" ) {
	n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
	alert( n );
}
```

如果使用者按一下 **取消**，此方法會傳回空字串。

## 提出問題

[`confirm` 方法](../window/window_confirm)會顯示 **確定** 和 **取消**，按一下 **確定** 時會傳回 true：

```javascript
if( confirm( "要排序所有行嗎？" ) ) {
	document.Sort( "A+", 0 );
}
```

## 顯示選項清單

[`PopupMenu` 物件](../popupmenu/index)會在游標處顯示功能表：

```javascript
menu = CreatePopupMenu();
menu.Add( "大寫", 1 );
menu.Add( "小寫", 2 );
n = menu.Track( 0 );
if( n == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( n == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

`Track` 方法會傳回所選項目的編號；如果使用者沒有選擇任何項目，則傳回 0。

## 要求選擇檔案

```javascript
strFile = editor.FileDialog( eeFileDialogOpen );
if( strFile != "" ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
```

如需了解如何指定標題和檔案類型，請參閱 [`FileDialog` 方法](../editor/filedialog)。
