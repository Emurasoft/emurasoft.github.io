# If a Plug-in Does Not Work (Tutorial)

These are the most frequent problems when you write a plug-in. {{win}}

## Errors in Visual Studio

| Message | Solution |
| --- | --- |
| `SNDMSG`: identifier not found | Add `#include <windowsx.h>` before `etlframe.h`. |
| `VERIFY`: identifier not found | Define `VERIFY` before `etlframe.h`. |
| `ETL_FRAME_CLASS_NAME`: errors in `etlframe.h` | Define `ETL_FRAME_CLASS_NAME` as the name of your class before `etlframe.h`. |
| unresolved external symbol `__imp_PathIsRelativeW` | Add `#pragma comment( lib, "shlwapi.lib" )`. |
| unresolved external symbol `_ETLCreateFrame` | Write `_ETL_IMPLEMENT` in one `.cpp` file. |
| `DllMain` already defined | Delete `dllmain.cpp` of the project template. |
| Symbols of `etlframe.h` are already defined | The header is in several `.cpp` files. Write `#define EE_EXTERN_ONLY` before `#include "etlframe.h"` in all of them except one. |
| LNK1104: cannot open file `MyPlugin.dll` | EmEditor uses the file. Close EmEditor. |

## The Plug-in Does Not Appear in EmEditor

- EmEditor Free does not load plug-ins. Check that EmEditor Professional is active.
- The DLL must be a 64-bit DLL. Check that the platform is **x64**.
- The functions must be exported. Check that **Module Definition File** has `exports.def` for the configuration that you build.
- If you changed `OnEvents` or the export file, check that all [functions to export](../exports/index) are still there.
- On another computer, a DLL that was built with /MD needs the Visual C++ Redistributable.

## The Plug-in Does Nothing

- Check that `OnCommand` is called: set a breakpoint, or write to the Output bar.
- A function returns 0 or a negative value if it fails. Check the return value. [Error Codes](../const/error) lists the error codes.
- If the document is read-only, the text cannot be changed.
- Many structures have the member `cbSize`. If it is not set, the message is ignored.
- Lines and columns begin at 0 in a plug-in, but at 1 in a macro.

## Settings Are Not Saved in the Release Version

See [Saving Settings (Tutorial)](settings).

## EmEditor Closes or Stops Responding

- Do not call a function that shows a message box in `OnEvents`.
- Set all members of a structure. Write `= { 0 }` when you define it.
- Do not use an empty pointer (NULL) for a string unless the page of the function allows it. For [`Editor_EditTemp`](../macro/editor_edittemp), use `L""` if there is no icon.
- Stop threads and timers when `EVENT_CLOSE_FRAME` comes.
- To see whether your plug-in is the reason, turn it off in **Customize Plug-ins**.
- If EmEditor displays "**An error occurred in the plug-in.**", or if it closes, see [If a Plug-in Causes an Error (Tutorial)](crash).

## See Also

- [Building and Debugging (Tutorial)](build_debug)
- [Your First Plug-in (Tutorial)](first_plugin)
- [Reliable Plug-ins (Tutorial)](reliable)
- [Testing a Plug-in Automatically (Tutorial)](auto_test)
- [Frequently Asked Questions about Plug-ins](../faq)
- [If a Plug-in Causes an Error (Tutorial)](crash)
