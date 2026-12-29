# Work with Dates and Times (Tutorial)

The `Date` object of JavaScript has the date and the time. This macro inserts the date of today in the form 2026-01-31. The function `pad` writes the month and the day with two digits:

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
function format( d ) {
	return d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() );
}
document.write( format( new Date() ) );
```

`getMonth` returns 0 for January, so the macro adds 1.

## To Insert the Time

This macro inserts the date and the time, for example, 2026-01-31 09:05:

```javascript
function pad( n ) {
	return n < 10 ? "0" + n : "" + n;
}
d = new Date();
document.write( d.getFullYear() + "-" + pad( d.getMonth() + 1 ) + "-" + pad( d.getDate() ) + " " + pad( d.getHours() ) + ":" + pad( d.getMinutes() ) );
```

To insert the date in the format of your system, use `document.write( new Date().toLocaleDateString() );`.

## To Calculate with Dates

This macro displays the date in 30 days:

```javascript
d = new Date();
d.setDate( d.getDate() + 30 );
alert( d.toLocaleDateString() );
```

This macro displays how many days are left until the end of the year:

```javascript
now = new Date();
today = new Date( now.getFullYear(), now.getMonth(), now.getDate() );
end = new Date( now.getFullYear(), 11, 31 );
alert( Math.round( ( end - today ) / ( 24 * 60 * 60 * 1000 ) ) );
```

## To Read a Date from the Text

This macro displays the day of the week of the selected date, such as 2026-01-31:

```javascript
m = document.selection.Text.match( /(\d+)-(\d+)-(\d+)/ );
if( m ) {
	d = new Date( m[1], m[2] - 1, m[3] );
	alert( [ "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday" ][ d.getDay() ] );
}
```

Do not write `new Date( "2026-01-31" )`. JScript does not understand this format.

## To Change the Format of All Dates

This macro changes the dates from the form 1/31/2026 to 2026-01-31 in the whole document:

```javascript
function pad( str ) {
	return str.length < 2 ? "0" + str : str;
}
str = document.Text;
document.selection.SelectAll();
document.selection.Text = str.replace( /\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, function( all, month, day, year ) {
	return year + "-" + pad( month ) + "-" + pad( day );
} );
```

## To Measure the Time of a Macro

```javascript
start = new Date();
document.Sort( "A+", 0 );
status = ( new Date() - start ) + " ms";
```

## See Also

- [Number Range Expression Syntax](../../howto/search/number_range_syntax)
- [Collect or Change Matched Strings (Tutorial)](tutorial_matches)
