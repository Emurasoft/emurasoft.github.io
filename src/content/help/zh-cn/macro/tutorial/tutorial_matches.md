# 收集或更改匹配的字符串 (教程)

要收集与[正则表达式](../../howto/search/search_regexp)匹配的字符串，请使用 JavaScript 的 `match` 方法。下面的宏在新文档中列出文档中的所有电子邮件地址：

```javascript
list = document.Text.match( /[\w.+-]+@[\w-]+(\.[\w-]+)+/g );
if( list ) {
	editor.NewFile();
	document.write( list.join( "\r\n" ) );
}
else {
	alert( "未找到" );
}
```

## 通过计算更改每个匹配项

JavaScript 的 `replace` 方法可以为每个匹配项调用一个函数，由该函数返回新的文本。下面的宏将选区中的所有数字乘以 2：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( strNumber ) {
	return parseInt( strNumber, 10 ) * 2;
} );
```

不使用宏，EmEditor 也可以做到这一点。请参阅[替换表达式语法](../../howto/search/replacement_expression_syntax)。

## 使用 EmEditor 的正则表达式

JavaScript 的正则表达式与 EmEditor 的不同。要使用 EmEditor 的正则表达式，请使用 [`Regex` 对象](../regex/index)：

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 1 ).Value + " = " + m.Item( 2 ).Value );
}
```

`Item( 0 )` 是整个匹配项，`Item( 1 )` 是第一对括号中的内容，依此类推。

## 提示

`document.Text` 会将整个文档读入内存。对于超大文件，请使用带 `eeFindExtract` 的 [`Find` 方法](../selection/selection_find)，它会将匹配的字符串写入新文档：

```javascript
document.selection.Find( "\\d+", eeFindExtract | eeFindMatchedOnly | eeFindReplaceRegExp );
```
