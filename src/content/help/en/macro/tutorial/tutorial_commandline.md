# Run a Macro from the Command Line (Tutorial) {{win}}

A batch file or Task Scheduler can start EmEditor and run a macro.

```
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

- `/sp` starts EmEditor separately from the windows that are already open.
- `/mf` specifies the macro. The macro runs after the file is opened.

This macro changes the file, saves it, and closes EmEditor:

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll );
document.Save( document.FullName );
editor.ExecuteCommandByID( 4119 );   // Close All
```

The last line runs the [**Close All** command](../../cmd/file/exit_all). Without it, the window of EmEditor stays open.

## To Give a Value to the Macro

Set an environment variable in the batch file:

```
set NEW_NAME=orange
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

The macro reads it with the [`GetEnv` method](../shell/get_env):

```javascript
strNew = shell.GetEnv( "NEW_NAME" );
document.selection.Replace( "apple", strNew, eeReplaceAll );
```

## Notes

- Do not use `alert`, `prompt`, or `confirm` in such a macro, because it waits for a click.
- To report a problem to the batch file, use the [`Stderr` method](../editor/stderr).

See [To Use Command Line Options](../../howto/file/file_commandline) for all options.
