# Find and Handle Errors (Tutorial)

## If a Macro Stops with an Error

EmEditor shows a message with the reason, the line, and the file. Click **Edit** to open the macro at this line.

| Message | Common reason |
| --- | --- |
| Object doesn't support property or method | A name is not correct, or the macro uses a new method of JavaScript that JScript does not have. |
| Syntax error, or Expected ';' | A parenthesis or a quotation mark is missing, or the macro uses `let` or `=>` without `#language = "V8"`. |
| Unexpected token, Unexpected end of input, or missing ) after argument list (V8) | A parenthesis, a brace, or a quotation mark is missing, or there is one too many. |
| ... is undefined, or ... is not defined | The macro reads a variable that has no value. Upper case and lower case are different. |

In Version 26.5.3 and earlier, a V8 macro with a mistake in its syntax ends without a message. See [JScript and V8 (Features)](../features/engines).

## To Go On After an Error

With `try` and `catch`, the macro does not stop:

```javascript
try {
	str = document.GetCell( 1, 1, eeCellIncludeNone );
	alert( str );
}
catch( e ) {
	alert( "Error: " + e.message );
}
```

In this example, an error occurs if the document is not in a CSV mode.

## To Avoid Errors

Look at the situation before the macro does its work:

```javascript
if( document.ReadOnly ) {
	alert( "This document is read-only." );
	Quit();
}
```

The [`Quit` method](../window/quit) ends the macro.

## To See What a Macro Does

Write values to the Output Bar:

```javascript
OutputBar.Visible = true;
OutputBar.writeln( "lines: " + document.GetLines() );
```

## If a Macro Does Not End

On the **Macros** menu, select [**Stop**](../../cmd/macros/macro_stop). A loop that never ends is the usual reason. Make sure that a loop changes the value that ends it.
