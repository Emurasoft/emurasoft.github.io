# ユーザーに入力を求める (チュートリアル)

## 文字列の入力を求めるには

[`prompt` メソッド](../window/window_prompt)は、テキスト ボックスを表示します。次のマクロは、単語の入力を求め、その単語の出現回数を表示します。

```javascript
str = prompt( "数える単語:", document.selection.Text );
if( str != "" ) {
	n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
	alert( n );
}
```

ユーザーが \[キャンセル\] をクリックすると、このメソッドは空の文字列を返します。

## 確認するには

[`confirm` メソッド](../window/window_confirm)は、\[OK\] と \[キャンセル\] を表示し、\[OK\] がクリックされると true を返します。

```javascript
if( confirm( "すべての行を並べ替えますか?" ) ) {
	document.Sort( "A+", 0 );
}
```

## 選択肢の一覧を表示するには

[`PopupMenu` オブジェクト](../popupmenu/index)を使用すると、カーソル位置にメニューを表示できます。

```javascript
menu = CreatePopupMenu();
menu.Add( "大文字に変換", 1 );
menu.Add( "小文字に変換", 2 );
n = menu.Track( 0 );
if( n == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( n == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

`Track` メソッドは、選択された項目の番号を返します。何も選択されなかった場合は 0 を返します。

## ファイルの選択を求めるには

```javascript
strFile = editor.FileDialog( eeFileDialogOpen );
if( strFile != "" ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
```

タイトルやファイルの種類を指定する方法については、[`FileDialog` メソッド](../editor/filedialog)を参照してください。
