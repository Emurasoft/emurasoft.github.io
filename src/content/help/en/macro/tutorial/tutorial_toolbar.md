# Make a Toolbar Button for a Macro (Tutorial)

The [Macros toolbar](../../cmd/view/show_macros_bar) shows a button for each macro of **My Macros**. With a few lines at the top of a macro, you can decide how its button looks:

```javascript
#title = "Trim"
#tooltip = "Delete the spaces at the end of lines"
#icon = "trim.ico"
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

- [`#title`](../directive/title) is the text on the button. With an empty string, the button has only the icon.
- [`#tooltip`](../directive/tooltip) is the text that appears when the pointer is on the button.
- [`#icon`](../directive/icon) is a file with an icon in the folder of the macro.

These lines must be the first lines of the macro. Do not write a comment above them.

## To Show the Button

1. Add the macro to [**My Macros**](../../dlg/macro_customize/my_macros/index).
2. Show the Macros toolbar. See [To Customize the Toolbar](../../howto/view/view_toolbar).

## To Show That a Macro Is On

If a macro turns a command on and off, the button can show the state of the command. Write the ID of the command after [`#status`](../directive/status):

```javascript
#status = 3979
#title = "Auto Copy"
editor.ExecuteCommandByID( 3979 );
```
