# 處理每一行 (教學)

許多巨集會對文件的每一行執行相同的工作。[`GetLines` 方法](../document/getlines)會傳回行數，[`GetLine` 方法](../document/getline)會傳回某一行的文字。第一行為 1。

此巨集會在每個非空行的前面加上編號：

```javascript
nLines = document.GetLines();
list = [];
n = 0;
for( y = 1; y <= nLines; y++ ) {
	str = document.GetLine( y );
	if( str != "" ) {
		n++;
		str = n + ". " + str;
	}
	list.push( str );
}
document.selection.SelectAll();
document.selection.Text = list.join( "\r\n" );
```

此巨集會先在清單中產生新的文字，然後一次取代整個文件。這比逐行變更快得多。請參閱[加快巨集的速度 (教學)](tutorial_speed)。

## 只處理選取的行

[`GetTopPointY`](../selection/selection_gettoppointy) 和 [`GetBottomPointY`](../selection/selection_getbottompointy) 方法會傳回選取範圍的第一行和最後一行：

```javascript
yTop = document.selection.GetTopPointY( eePosLogical );
yBottom = document.selection.GetBottomPointY( eePosLogical );
nChars = 0;
for( y = yTop; y <= yBottom; y++ ) {
	nChars += document.GetLine( y ).length;
}
alert( ( yBottom - yTop + 1 ) + " 行，" + nChars + " 個字元" );
```

## 只變更一行

```javascript
y = document.selection.GetActivePointY( eePosLogical );
document.selection.SetActivePoint( eePosLogical, 1, y );
document.selection.EndOfLine( true, eeLineLogical );
document.selection.Text = document.selection.Text.toUpperCase();
```

此巨集會選取游標所在的行（不含換行字元），並將字母變更為大寫。

## 提示

如果[規則運算式](../../howto/search/search_regexp)就能完成工作，請使用 [`Replace` 方法](../selection/selection_replace)來代替迴圈。下面這一行會在每一行的前面加上「- 」：

```javascript
document.selection.Replace( "^", "- ", eeReplaceAll | eeFindReplaceRegExp );
```
