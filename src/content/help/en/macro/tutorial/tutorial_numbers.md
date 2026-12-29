# Work with Numbers (Tutorial)

## Text or Number

The text of a document is always a string, also if it contains only digits. `+` joins strings, so `"10" + 5` is `"105"`. Change the string to a number first:

```javascript
str = "10";
alert( parseInt( str, 10 ) + 5 );
```

For numbers with a decimal point, use `parseFloat`. If the string is not a number, the result is `NaN`. To test it, use `isNaN`.

## To Insert Numbers

This macro writes the numbers from 1 to 10 at the start of the first 10 lines:

```javascript
document.selection.StartOfDocument();
document.Numbering( "1. ", "1", 10 );
```

The second value is the increase from line to line. See the [`Numbering` method](../document/numbering) for more options.

## To Change All Numbers

These macros change the numbers in the selected text. The function gets each number, and returns the new text. The first three macros are for whole numbers: they also change the digits after a decimal point.

To add 1 to each number:

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return parseInt( n, 10 ) + 1;
} );
```

To write each number with at least 3 digits, such as 007:

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	while( n.length < 3 ) {
		n = "0" + n;
	}
	return n;
} );
```

To write a comma after each group of 3 digits, such as 1,234,567:

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return n.replace( /(\d)(?=(\d{3})+$)/g, "$1," );
} );
```

To round each price to 2 decimal places:

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+\.\d+/g, function( n ) {
	return parseFloat( n ).toFixed( 2 );
} );
```

## To Change Between Decimal and Hexadecimal

```javascript
alert( ( 255 ).toString( 16 ) );
alert( parseInt( "ff", 16 ) );
```

## To Find the Largest Number

```javascript
list = document.Text.match( /\d+/g );
if( list ) {
	max = 0;
	for( i = 0; i < list.length; i++ ) {
		max = Math.max( max, parseInt( list[i], 10 ) );
	}
	alert( max );
}
```

## To Insert a Random Number

This macro inserts a number from 1 to 100:

```javascript
document.write( Math.floor( Math.random() * 100 ) + 1 );
```

## See Also

- [Collect or Change Matched Strings (Tutorial)](tutorial_matches)
- [Replacement Expression Syntax](../../howto/search/replacement_expression_syntax)
