# EE\_RUN\_MACRO

Runs a macro. You can send this message explicitly or by using the [Editor\_RunMacro](../macro/editor_runmacro)
inline function.

```cpp
EE_RUN_MACRO
wParam = 0;
lParam = (LPARAM) (RUN_MACRO_INFO*) pRMI;
```

## Parameters

`pRMI`

Pointer to the [RUN\_MACRO\_INFO](../structure/run_macro_info) structure.

## Return Values

The return value is one of the following values.

| Value | Meaning |
| --- | --- |
| S\_OK | The macro was run. If an error occurred in the macro, EmEditor displayed it in a dialog box, and the return value is also S\_OK. |
| S\_ASYNC | The macro was started, but it has not ended yet. This value is returned only without MACRO\_SYNC\_ONLY. |
| S\_EDIT\_TEMP | A macro error occurred, and the user clicked **Edit** in the dialog box, but the source code is not in a text file. The caller should open the source file with the cursor position set according to the information provided by the ptErrorPos parameter. |
| E\_FAIL or another negative value | The macro could not be run. |

Without MACRO\_SYNC\_ONLY, the function can return before the macro ends. The error position and the output string are then not returned.

## Version

Supported on EmEditor Version 9.00 or later.
