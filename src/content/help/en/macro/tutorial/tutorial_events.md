# Run a Macro Automatically (Tutorial)

A macro can run by itself when something happens, such as when you open or save a file.

This macro deletes the spaces and tabs at the end of all lines:

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

To run it each time you save a file:

1. On the **Macros** menu, select **Customize**, and open the [**My Macros** page](../../dlg/macro_customize/my_macros/index).
2. Click **Add**, and select the macro.
3. Select **Runs at events**, and click **Events**.
4. Select **Before saving**, and click **OK** in both dialog boxes.

## Useful Events

| Event | When the macro runs |
| --- | --- |
| **File opened** | After you open a file |
| **Before saving** | Before EmEditor saves a file |
| **Active document changed** | When you go to another tab |
| **Selection changed** | When the selection changes, after the delay time |
| **Configuration changed** | When you select another configuration |
| **File dropped** | When you drop files on EmEditor. EmEditor does not open them; the macro finds their names in the [`DroppedFiles` collection](../dropped_files/index). |

## To Run the Macro Only for Some Files

Look at the name or the configuration first:

```javascript
if( /\.txt$/i.test( document.Name ) ) {
	document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
}
```

## Notes

- Keep these macros short, because EmEditor waits for them.
- A macro that runs at an event should not show messages with `alert`. Use `status` instead.
- To start EmEditor without these macros, use the `/ne` [command line option](../../howto/file/file_commandline).
