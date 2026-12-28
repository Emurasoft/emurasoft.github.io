# Run a Command of EmEditor (Tutorial)

Some commands have no method of their own. A macro can run them with their ID:

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4278 );   // Delete Spaces at End of Lines
```

To find the ID and an example, open the page of the command in the [command reference](../../cmd/index), and look at **Macros**.

You can also [record a macro](tutorial_record) while you select the command, and then select [**Edit**](../../cmd/macros/macro_edit) on the **Macros** menu to see the line.

## To Turn a Command On or Off

Commands such as **No Wrap** are on or off. To make sure that a command is on, look at its status first:

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );   // No Wrap
}
```

The [`QueryStatusByID` method](../editor/editor_querystatusbyid) returns `eeStatusLatched` if the command is on, and `eeStatusEnabled` if it can be used now.

## To Run Another Macro or a Program

```javascript
editor.ExecuteMacro( "C:\\Macros\\Trim.jsee" );
shell.Run( "notepad.exe" );
```

See the [`ExecuteMacro` method](../editor/editor_executemacro) and the [`Run` method](../shell/run).
