# If a Plug-in Causes an Error (Tutorial)

If a plug-in uses a wrong address, or does not catch an exception, Windows would normally close the whole program. EmEditor catches many of these errors. This page shows what the user sees, and how you find the place in the code. {{win}}

## What Happens

| Place of the error | What EmEditor does |
| --- | --- |
| `OnCommand`, `OnEvents`, `QueryStatus` | Displays "**An error occurred in the plug-in.**" with the path of the DLL and the name of the function. |
| A thread of the plug-in, or the window procedure of its own window | Displays a message about the error, and then closes. |
| A timer function (`SetTimer` without a window) | Nothing. Windows ignores the error, and the rest of the function does not run. |

In the first case, the user can select one of three buttons:

- **Disable** turns off the plug-in in [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins). The user can turn it on again there.
- **Ignore** continues. The function of the plug-in ends at the place of the error, so its work is incomplete.
- **Close EmEditor** closes EmEditor and writes a crash report.

Even if EmEditor continues, the plug-in did not free its memory or close its files, and may have damaged data of EmEditor. Save the documents, and restart EmEditor. In your code, catch the errors that you expect. See [Reliable Plug-ins (Tutorial)](reliable).

## The Crash Report

The crash report is a text file with the name `Crash-` and the date and the time. It is in the folder `C:\ProgramData\Emurasoft\EmEditor\Error`, or in the folder `Error` of the EmEditor folder if EmEditor saves its settings in INI files, as the portable version does. The message has a link to the folder. If a user of your plug-in reports an error, ask for this file. It contains paths of the computer, so do not publish it.

These lines are important for you:

```text
Exception Code: 0xC0000005 (STATUS_ACCESS_VIOLATION), AV: write at 0x0000000000000000
...
=== Stack ===
00007FF906FF18A2 (MyPlugin): CMyFrame::OnCommand
...
C:\Projects\MyPlugin\MyPlugin.dll:MyPlugin.dll (00007FF906FF0000), size: 151552
...
SuspectModule: C:\Projects\MyPlugin\MyPlugin.dll
```

- `Exception Code` is the type of the error. In this example, the plug-in wrote to the address 0, so it used an empty pointer.
- The lines after `Stack` show in which functions the error happened. The first line is the innermost function.
- `SuspectModule` is the file that probably caused the error.

| Code | Meaning |
| --- | --- |
| 0xC0000005 | Wrong address: an empty pointer, a deleted object, or an index that is too large |
| 0xE06D7363 | An exception of C++ that was not caught |
| 0xC00000FD | Not enough stack: a function calls itself endlessly, or a local variable is too large |
| 0xC0000094 | A division by zero |

## Names of the Functions

The names of the functions are in the PDB file, which Visual Studio creates together with the DLL. If `MyPlugin.pdb` is in the folder of the DLL, the report shows the names. Without this file, the name is missing, or it is the name of another function, usually `PlugInProc`. So do not trust the names in a report of a user who does not have the PDB file.

You can still find the function yourself:

1. Set **Linker > Debugging > Generate Map File** to **Yes (/MAP)**, and keep the files `MyPlugin.map` and `MyPlugin.pdb` of each version that you share.
2. The addresses are hexadecimal. Subtract the address of the DLL from the address on the stack. In the example, `00007FF906FF18A2` minus `00007FF906FF0000` is `18A2`.
3. Add `180000000`, the normal address of a DLL. The result is `1800018A2`.
4. In the map file, search the column **Rva+Base** for the last function that begins at or before this address:

```text
 0001:000008a0       ?OnCommand@CMyFrame@@UEAAXPEAUHWND__@@@Z 00000001800018a0 f   MyPlugin.obj
```

## Find the Error with the Debugger

If you can repeat the error yourself, the debugger is faster. Start EmEditor from Visual Studio as in [Building and Debugging (Tutorial)](build_debug). The debugger stops at the line that causes the error. If it does not stop because EmEditor catches the error, select **Debug > Windows > Exception Settings**, and turn on **Win32 Exceptions** and **C++ Exceptions**.

If the error happens only sometimes:

- Turn on **C/C++ > General > Enable Address Sanitizer** in a test program for your calculations. It stops when the code reads or writes outside of a buffer.
- Check whether a pointer to a string is still valid after the text of the document changed.
- Check whether a thread, a timer, or a window continues to exist after `EVENT_CLOSE_FRAME`.

## See Also

- [Reliable Plug-ins (Tutorial)](reliable)
- [Building and Debugging (Tutorial)](build_debug)
- [If a Plug-in Does Not Work (Tutorial)](troubleshoot)
- [Long Work in the Background (Tutorial)](thread)
