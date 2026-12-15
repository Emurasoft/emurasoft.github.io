# Display a Message Box (Tutorial) {{win}}

To display simple text in a message box, you can use [alert Method](../window/window_alert) or [confirm Method](../window/window_confirm).
However, the alert method displays only an OK button, and the confirm method displays only OK and Cancel buttons.
To display more complex text in a message box, use Popup Method of WshShell Object.

The following example code displays the text Continue? and then YES, NO, and CANCEL buttons.
The variable n is assigned the value 6 if YES button is selected, 7 if NO button is selected, or 2 if CANCEL button is selected.

### \[JavaScript (JScript)\]

```javascript
WshShell = new ActiveXObject( "WScript.Shell" );
n = WshShell.Popup( "Continue?", 0, "EmEditor", 3 );
```

### \[VBScript\]

```vbscript
Set WshShell = CreateObject( "WScript.Shell" )
n = WshShell.Popup( "Continue?", 0, "EmEditor", 3 )
```

## References

[Microsoft MSDN Library: Popup Method](https://docs.microsoft.com/en-us/previous-versions//x83z1d9f(v=vs.85))
