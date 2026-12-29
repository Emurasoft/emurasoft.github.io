# Share a Macro with Others (Tutorial)

A macro is a text file, so you can send it to other people, or copy it to another PC. They need EmEditor Professional to run it.

## Before You Share It

- **Select the engine.** Another PC can have another default engine. Write `#language = "V8"` or `#language = "JScript"` at the top. See [JScript and V8 (Features)](../features/engines).
- **Include all files.** Send also the files of [`#include`](../directive/include) and [`#icon`](../directive/icon). If a macro has their names without a folder, keep them in the same folder as the macro.
- **Do not write your own paths.** `C:\\Users\\...` is different on each PC. This macro opens a file that is in the same folder as the macro:

```javascript
strFolder = ScriptFullName.substr( 0, ScriptFullName.length - ScriptName.length );
editor.OpenFile( strFolder + "list.txt", 0, eeOpenAllowNewWindow );
```

- **Test the version.** New methods do not exist in an older version. This macro stops if EmEditor is too old:

```javascript
n = parseFloat( editor.Version );
if( n < 25 ) {
	alert( "This macro needs EmEditor 25 or later." );
	Quit();
}
```

- **Save it as UTF-8 with a signature (BOM)** if it has characters other than ASCII, such as é or 日.
- **Remove secrets.** Do not leave a password or an API key in the macro.
- **Write what it does.** A comment at the top tells others what the macro changes:

```javascript
// Deletes the spaces at the end of all lines. Works on the current document.
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

## To Use a Macro of Someone Else

A macro can read, change, and delete files, so read it before you run it, and run only the macros that you trust. Then follow the steps in [To Run a Macro File](../../howto/macro/macro_run).

## For Windows and Mac

Many macros run on both. See [Macros on a Mac](../../howto/mac/mac_macros) for the differences.

## See Also

- [Use the Same Code in Many Macros (Tutorial)](tutorial_include)
- [Make a Toolbar Button for a Macro (Tutorial)](tutorial_toolbar)
