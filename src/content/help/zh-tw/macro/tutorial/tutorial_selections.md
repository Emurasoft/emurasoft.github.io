# 使用多重選取 (教學)

EmEditor 可以同時有[兩個以上的選取範圍](../../howto/edit/edit_multiple)。巨集可以建立、讀取這些選取範圍，並一次變更全部。

此巨集會選取所有以大寫字母開頭的單字，並將其變更為大寫：

```javascript
document.selection.Find( "\\b[A-Z]\\w+", eeFindSelectAll | eeFindReplaceRegExp | eeFindReplaceCase );
document.selection.ChangeCase( eeCaseUpperCase );
```

[`Count` 屬性](../selection/selection_count)會傳回選取範圍的數目。如果只有一般的選取範圍，則會傳回 0。有兩個以上的選取範圍時，[`Text` 屬性](../selection/selection_text)會傳回所有選取範圍的文字，每個選取範圍各占一行：

```javascript
if( document.selection.Count > 1 ) {
	list = document.selection.Text.split( "\r\n" );
	alert( list[0] );
}
```

## 垂直選取

此巨集會選取前四行的第 1 到 3 欄，並將其刪除：

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 1 );
document.selection.Mode = eeModeBox;
document.selection.SetActivePoint( eePosLogical, 4, 4, true );
document.selection.Delete();
```

[`Mode` 屬性](../selection/selection_mode)可變更選取的類型。另請參閱[選取文件的一部分](../../howto/edit/edit_select)。
