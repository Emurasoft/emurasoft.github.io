# To Write a Macro

If you cannot [record](macro_record) what you need, you can write a macro. A macro is a small program in JavaScript. {{pro}}

1. Create a new document, and type this line:

   ```javascript
   document.selection.Text = "Hello!";
   ```

2. Save the file with the `.jsee` extension, such as `Hello.jsee`.
3. On the **Macros** menu, select [**Select This**](../../cmd/macros/macro_select_this).
4. Go to another document, and select [**Run**](../../cmd/macros/quick_macro_run) on the **Macros** menu.

The macro types "Hello!" at the cursor.

## Examples

This macro puts tags around the selected text:

```javascript
document.selection.Text = "<b>" + document.selection.Text + "</b>";
```

This macro replaces all "cat" with "dog", and then changes several spaces to one space:

```javascript
document.selection.Replace( "cat", "dog", eeFindReplaceCase | eeReplaceAll );
document.selection.Replace( " +", " ", eeFindReplaceRegExp | eeReplaceAll );
```

This macro adds a hyphen to each line that is not empty:

```javascript
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "- ";
	}
}
```

## To Learn How to Write a Macro

- Record a macro, and select [**Edit**](../../cmd/macros/macro_edit) on the **Macros** menu to see how it is written.
- Each page of a [command](../../cmd/index) in this help shows how to run the command from a macro.
- See the [tutorial](../../macro/tutorial/index), and the [macro reference](../../macro/index).

## If a Macro Has an Error

EmEditor shows the number of the line with the error. Correct this line, save the macro, and run it again.

## See Also

- [To Run a Macro File](macro_run)
- [Macros on a Mac](../mac/mac_macros)
