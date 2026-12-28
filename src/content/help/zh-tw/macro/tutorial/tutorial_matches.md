# 收集或變更符合的字串 (教學)

若要收集符合[規則運算式](../../howto/search/search_regexp)的字串，請使用 JavaScript 的 `match` 方法。此巨集會在新文件中列出文件中的所有電子郵件地址：

```javascript
list = document.Text.match( /[\w.+-]+@[\w-]+(\.[\w-]+)+/g );
if( list ) {
	editor.NewFile();
	document.write( list.join( "\r\n" ) );
}
else {
	alert( "找不到" );
}
```

## 以計算結果變更每個符合的字串

JavaScript 的 `replace` 方法可以針對每個符合的字串呼叫函式。函式會傳回新的文字。此巨集會將選取範圍中的所有數字變成兩倍：

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( strNumber ) {
	return parseInt( strNumber, 10 ) * 2;
} );
```

EmEditor 不使用巨集也能做到。請參閱[取代運算式語法](../../howto/search/replacement_expression_syntax)。

## 使用 EmEditor 的規則運算式

JavaScript 的規則運算式與 EmEditor 的不同。若要使用 EmEditor 的規則運算式，請使用 [`Regex` 物件](../regex/index)：

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 1 ).Value + " = " + m.Item( 2 ).Value );
}
```

`Item( 0 )` 是整個符合的字串，`Item( 1 )` 是第一對括號的內容，依此類推。

## 提示

`document.Text` 會將整個文件讀入記憶體。如果檔案非常大，請使用 [`Find` 方法](../selection/selection_find)並指定 `eeFindExtract`，將符合的字串寫入新文件：

```javascript
document.selection.Find( "\\d+", eeFindExtract | eeFindMatchedOnly | eeFindReplaceRegExp );
```
