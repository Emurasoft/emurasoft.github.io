# Building and Debugging (Tutorial)

EmEditor keeps the DLL file of a plug-in open while it uses it. This page shows how to work with that, and how to stop the plug-in in the debugger. {{win}}

## Close EmEditor Before You Build

If EmEditor uses the DLL, Visual Studio cannot write it, and shows the error LNK1104 ("cannot open file"). Close all windows of EmEditor. If the EmEditor icon is in the notification area of the taskbar, right-click it and exit there as well.

## Start EmEditor from Visual Studio

1. On the **Project** menu, select **Properties**, and select the **Debugging** page.
2. In **Command**, enter the path of EmEditor, for example `C:\Program Files\EmEditor\EmEditor.exe`.
3. In **Command Arguments**, enter `/sp`, and a file to open if you need one: `/sp "C:\Projects\test.txt"`.
4. Add the debug version of the DLL once with [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins).
5. Press F5. EmEditor starts, and Visual Studio stops at your breakpoints.

The switch `/sp` starts EmEditor as a separate process. Without it, a running EmEditor opens the file, the new process ends, and the debugger ends with it. With `/sp`, some features that work with several windows and tabs are not available.

To debug an EmEditor that is already running, use **Attach to Process** on the **Debug** menu, and select `EmEditor.exe`.

## Display Values While You Test

`OutputDebugStringW()` writes to the **Output** window of Visual Studio. You can also write to the Output bar of EmEditor:

```cpp
WCHAR sz[80];
swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
```

Do not leave message boxes in [`OnEvents`](events). A message box itself changes the focus, so EmEditor sends more events while it is open.

## Release Version

Give other people only the release version. A debug version needs files that only Visual Studio installs. In a release version, the setting **C/C++ > Code Generation > Runtime Library** decides what the other computer needs:

- **Multi-threaded (/MT)**: the DLL works without other files.
- **Multi-threaded DLL (/MD)**: the computer needs the Visual C++ Redistributable.

## See Also

- [If a Plug-in Does Not Work (Tutorial)](troubleshoot)
- [Sharing a Plug-in (Tutorial)](share)
- [Testing a Plug-in Automatically (Tutorial)](auto_test)
- [Building from the Command Line (Tutorial)](command_line)
- [If a Plug-in Causes an Error (Tutorial)](crash)
