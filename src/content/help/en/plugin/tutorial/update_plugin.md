# Updating an Old Plug-in (Tutorial)

Plug-ins for older versions of EmEditor often need only a few changes. {{win}}

## Build It for x64

EmEditor for Windows Version 25.2 and later is available only as a 64-bit version. It cannot load a 32-bit plug-in. If you do not have the source code, ask the author for a 64-bit version.

1. Open the project in the present version of Visual Studio, and let it update the project.
2. Copy the present files `plugin.h`, `etlframe.h`, and `exports.def` from the [plug-in library](https://github.com/Emurasoft/emeditor-plugin-library) to the project.
3. In the **Configuration Manager**, add the platform **x64**.
4. On the [first page](first_plugin), compare the settings of the project.
5. Build the plug-in, and correct the errors.

## Errors and Corrections

| Message of the compiler | Correction |
| --- | --- |
| C2664: cannot convert `POINT *` to `POINT_PTR *` | Use [`POINT_PTR`](../structure/point_ptr) for positions in the text. |
| C2664: cannot convert `SIZE *` to `SIZE_PTR *` | Use [`SIZE_PTR`](../structure/size_ptr). |
| C2039: `cb` is not a member of `_GET_LINE_INFO` | Use `cch`. It is the size of the buffer in characters. |
| C2065: `EVENT_LANGUAGE`: undeclared identifier | Use `EVENT_UI_CHANGED`. |
| C2065: `LFI_USE_TEMP_FILE`: undeclared identifier | Use `LFI_USE_DISK_MODE`. |
| C2065: `GWL_USERDATA`: undeclared identifier | Use `GetWindowLongPtr`, `SetWindowLongPtr`, and `GWLP_USERDATA`. |
| C2039: `UserMessage` is not a member of `CMyFrame` | Add the function to your class. The same is true for `UseDroppedFiles`, `DisableAutoComplete`, and `PreTranslateMessage`. [Framework Functions](../framework/index) lists all functions that the class must have. |
| C2039: `_USE_CUSTOM_BAR` is not a member of `CMyFrame` | Add the constant to `enum`. See [CETLFrame Member Variables](../member_variables/index). |
| C3861: `Editor_Insert`: identifier not found | Use the function with `W` at the end, here `Editor_InsertW`. |

## Warnings That You Must Not Ignore

| Warning | Meaning |
| --- | --- |
| C4244, C4267 | A 64-bit number is put into a variable of 32 bits, for example the number of lines into an `int`. Use `UINT_PTR` or `LONG_PTR`. |
| C4302, C4311, C4312 | A pointer or a handle is put into a variable of 32 bits. The plug-in will crash. Use `LONG_PTR`. |

## Use the New Functions

- Texts are Unicode. Use the functions that end with `W`, and `WCHAR` instead of `TCHAR`.
- `Editor_FindReplace` takes the place of several older functions, and returns the number of matches.
- With `EI_GET_BAR_TEXT_COLOR` and other commands, a window can follow the theme. See [Dark Mode and High Resolutions (Tutorial)](dark_mode).
- [New Functions by Version](../versions) lists the functions that were added in each version.

## See Also

- [Your First Plug-in (Tutorial)](first_plugin)
- [If a Plug-in Does Not Work (Tutorial)](troubleshoot)
- [Sharing a Plug-in (Tutorial)](share)
