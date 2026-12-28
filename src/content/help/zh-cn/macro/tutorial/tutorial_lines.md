# 逐行处理 (教程)

许多宏会对文档的每一行执行相同的操作。[`GetLines` 方法](../document/getlines)返回行数，[`GetLine` 方法](../document/getline)返回某一行的文本。第一行的行号是 1。

下面的宏在每个非空行的前面加上编号：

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

这个宏先在列表中生成新的文本，然后一次性替换整个文档。这比逐行更改快得多。请参阅[让宏运行得更快 (教程)](tutorial_speed)。

## 只处理所选的行

[`GetTopPointY`](../selection/selection_gettoppointy) 和 [`GetBottomPointY`](../selection/selection_getbottompointy) 方法返回选区的第一行和最后一行：

```javascript
yTop = document.selection.GetTopPointY( eePosLogical );
yBottom = document.selection.GetBottomPointY( eePosLogical );
nChars = 0;
for( y = yTop; y <= yBottom; y++ ) {
	nChars += document.GetLine( y ).length;
}
alert( ( yBottom - yTop + 1 ) + " 行，" + nChars + " 个字符" );
```

## 只更改一行

```javascript
y = document.selection.GetActivePointY( eePosLogical );
document.selection.SetActivePoint( eePosLogical, 1, y );
document.selection.EndOfLine( true, eeLineLogical );
document.selection.Text = document.selection.Text.toUpperCase();
```

这个宏选择光标所在的行（不包括换行符），并将字母转换为大写。

## 提示

如果用[正则表达式](../../howto/search/search_regexp)就能完成，请使用 [`Replace` 方法](../selection/selection_replace)代替循环。下面这一行代码在每行的前面加上 "- "：

```javascript
document.selection.Replace( "^", "- ", eeReplaceAll | eeFindReplaceRegExp );
```
