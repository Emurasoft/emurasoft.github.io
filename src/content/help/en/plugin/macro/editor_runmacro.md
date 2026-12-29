# Editor\_RunMacro

Runs a macro. You can use this inline function or explicitly send the [EE\_RUN\_MACRO](../message/ee_run_macro)
message.

```cpp
HRESULT Editor_RunMacro( HWND hwnd, UINT nFlags, UINT nDefMacroLang, LPCWSTR pszMacroFile, LPCWSTR pszText, const POINT_PTR* pptOrgPos, const POINT_PTR* pptCodePos, POINT_PTR* pptErrorPos, HGLOBAL* phstrResult );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

Specifies one of the following values, which can be combined with MACRO\_SYNC\_ONLY.

| Value | Meaning |
| --- | --- |
| RUN\_FILE | pszMacroFile parameter is valid. |
| RUN\_TEXT | pszText parameter is valid. |
| MACRO\_SYNC\_ONLY | Executes the macro synchronously. Supported on Version 22.2 or later. |

`nDefMacroLang`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | The macro is JScript. |
| MACRO\_LANG\_V8 | The macro is V8. Supported on Version 22.1 or later. |
| MACRO\_LANG\_VBSCRIPT | The macro is VBScript. |
| MACRO\_LANG\_UNKNOWN | The macro language is unknown. |

`pszMacroFile`

Specifies the path and file name of the macro file you want to run.

`pszText`

Specifies a macro text on memory that you want to run.

`pptOrgPos`

Specifies the zero-based position that the macro reads with the `x` and `y` properties of its `Interface` object. The macro gets one-based values. Specify NULL if you do not need it.

`pptCodePos`

Specifies the zero-based position of the macro text in your document. EmEditor adds it to the position of an error. Specify NULL if the text is not a part of a document.

`pptErrorPos`

Receives the zero-based position of the error if the return value is S\_EDIT\_TEMP. Otherwise, both members are set to -1. This parameter can be NULL.

`phstrResult`

Receives the handle to the output string that the macro returns. Initialize the variable to NULL before you call this function. The caller is responsible for freeing this handle by using the GlobalFree function.

## Return Values

The return value is one of the following values.

| Value | Meaning |
| --- | --- |
| S\_OK | The macro was run. If an error occurred in the macro, EmEditor displayed it in a dialog box, and the return value is also S\_OK. |
| S\_ASYNC | The macro was started, but it has not ended yet. This value is returned only without MACRO\_SYNC\_ONLY. |
| S\_EDIT\_TEMP | A macro error occurred, and the user clicked **Edit** in the dialog box, but the source code is not in a text file. The caller should open the source file with the cursor position set according to the information provided by the pptErrorPos parameter. |
| E\_FAIL or another negative value | The macro could not be run. |

Use FAILED( hr ) to find out whether the macro could not be run. Without MACRO\_SYNC\_ONLY, the function can return before the macro ends. The return value can then be S\_ASYNC, and the error position and the output string are not returned.

## Examples

The following example runs a V8 macro that sorts the lines of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // the text ends with a newline
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 9.00 or later.
