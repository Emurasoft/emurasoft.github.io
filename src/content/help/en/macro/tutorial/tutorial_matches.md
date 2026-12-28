# Collect or Change Matched Strings (Tutorial)

To collect the strings that match a [regular expression](../../howto/search/search_regexp), use the `match` method of JavaScript. This macro lists all the email addresses of the document in a new document:

```javascript
list = document.Text.match( /[\w.+-]+@[\w-]+(\.[\w-]+)+/g );
if( list ) {
	editor.NewFile();
	document.write( list.join( "\r\n" ) );
}
else {
	alert( "Not found" );
}
```

## To Change Each Match with a Calculation

The `replace` method of JavaScript can call a function for each match. The function returns the new text. This macro doubles all the numbers in the selection:

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( strNumber ) {
	return parseInt( strNumber, 10 ) * 2;
} );
```

EmEditor can also do this without a macro. See [Replacement Expression Syntax](../../howto/search/replacement_expression_syntax).

## To Use the Regular Expressions of EmEditor

The regular expressions of JavaScript are different from those of EmEditor. To use the ones of EmEditor, use the [`Regex` object](../regex/index):

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 1 ).Value + " = " + m.Item( 2 ).Value );
}
```

`Item( 0 )` is the whole match, `Item( 1 )` is the first pair of parentheses, and so on.

## Tips

`document.Text` reads the whole document into memory. For a very large file, use the [`Find` method](../selection/selection_find) with `eeFindExtract`, which writes the matched strings to a new document:

```javascript
document.selection.Find( "\\d+", eeFindExtract | eeFindMatchedOnly | eeFindReplaceRegExp );
```
