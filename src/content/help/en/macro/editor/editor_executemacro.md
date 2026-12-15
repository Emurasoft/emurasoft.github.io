# ExecuteMacro Method (Editor Object)

Executes a specified macro.

### \[JavaScript\]

```javascript
editor.ExecuteMacro( strMacroFileName[, nFlags] );
```

### \[VBScript\]

```vbscript
editor.ExecuteMacro strMacroFileName[, nFlags]
```

## Parameters

`strMacroFileName`

Specifies the path and file name of the macro file you want to run, or macro text in memory that you want to run.

`nFlags`

Specifies a combination of the following values. If omitted, `strMacroFileName` specifies the path and file name of the macro file, and the type of the macro is determined by the file extension.

|     |     |
| --- | --- |
| eeRunFile | The `strMacroFileName` parameter specifies the path and file name of the macro file. |
| eeRunText | The `strMacroFileName` parameter specifies macro text in memory. |
| eeMacroLangJScript | The macro is JScript. |
| eeMacroLangV8 | The macro is V8. |
| eeMacroLangVBScript | The macro is VBScript. |
| eeMacroSyncOnly | Executes the macro synchronously. |

## Return Values

The return value is not used.

## Examples

### \[JavaScript\]

```javascript
editor.ExecuteMacro( "E:\\Macros\\Macro.jsee", eeRunFile | eeMacroLangJScript );
editor.ExecuteMacro( "alert('Hello')", eeRunText | eeMacroLangJScript );
```

### \[VBScript\]

```vbscript
editor.ExecuteMacro "E:\Macros\Macro.jsee", eeRunFile Or eeMacroLangJScript
editor.ExecuteMacro "alert('Hello')", eeRunText Or eeMacroLangJScript
```

## Version

Supported on EmEditor Professional Version 17.0 or later.
