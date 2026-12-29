# Frequently Asked Questions about Plug-ins

Short answers to questions of developers, with links to the details. {{win}}

## Before You Begin

### Which programming language can I use?

C++ is best, because the header files, the framework, and all examples are for C++. Other languages also work if they can create a 64-bit DLL that exports functions like a DLL written in C. [A Plug-in without the Framework (Tutorial)](tutorial/no_framework) has an example in Rust.

An ordinary .NET class library, for example in C#, does not work, because it does not export such functions. If you prefer C#, Python, or another language, write a program that reads and writes text, and run it as an [external tool](../howto/customize/tools_external), from a macro, or from a [small plug-in](tutorial/external_program).

### Which versions of EmEditor load my plug-in?

EmEditor Professional for Windows. EmEditor Free and EmEditor for Mac do not load your plug-in. If your extension must also work there, write a [macro](plugin_or_macro).

### Can I give away or sell my plug-in?

Yes. The [plug-in library](https://github.com/Emurasoft/emeditor-plugin-library) and the [samples](samples) have the MIT license. It also allows commercial use, if you keep the copyright notice and the text of the license. See [Sharing a Plug-in (Tutorial)](tutorial/share).

### Do I have to build the plug-in again for each new version of EmEditor?

No. New versions add functions, and the existing ones stay. Build the plug-in again only if you want to use the new functions. Then get the present `plugin.h`. A 32-bit plug-in is an exception: it must be built again for x64. See [Updating an Old Plug-in (Tutorial)](tutorial/update_plugin).

## What a Plug-in Can Do

### Can one plug-in have several commands?

Yes, but EmEditor shows only one menu item. See [Several Commands in One Plug-in (Tutorial)](tutorial/several_commands).

### Can a plug-in change the color of some words?

There is no function that colors a certain place in the text. A plug-in can change the highlighted words of the configuration with a macro, which it runs with [`Editor_RunMacro`](macro/editor_runmacro). See [Change Colors and Highlighted Words (Tutorial)](../macro/tutorial/tutorial_highlight). To show the user where something is, you can also use [bookmarks](tutorial/mark_text), or a list in a [custom bar](tutorial/custom_bar).

### Can a plug-in work with a document that is not active?

It can read it. For [`Editor_GetLineW`](macro/editor_getlinew), specify the document in [GET\_LINE\_INFO](structure/get_line_info). [`Editor_DocInfoEx`](macro/editor_docinfoex) returns the path, the encoding, and other information. To change the text, activate the document first with `EI_SET_ACTIVE_DOC`. See [Working with Documents and Files (Tutorial)](tutorial/documents).

### Can another program send the messages of the plug-in interface to EmEditor?

Only messages that contain nothing but numbers. A string or a structure is an address in the memory, and it is valid only in the process that created it. The address of another program can crash EmEditor. Let the other program start EmEditor with a [macro](../macro/tutorial/tutorial_commandline), or write a plug-in that talks to the program.

### Can a plug-in run without a window of EmEditor?

No. EmEditor loads the plug-ins when it starts, and each function needs the handle of a window.

## While You Develop

### Why can Visual Studio not write the DLL?

EmEditor uses the file. Close EmEditor before you build. See [Building and Debugging (Tutorial)](tutorial/build_debug).

### Why does a function return 0 or an error?

The most frequent reasons are: `cbSize` of the structure is not set, the document is read-only, or the function is not available in Fast View mode or outside of CSV mode. See [If a Plug-in Does Not Work (Tutorial)](tutorial/troubleshoot) and [Error Codes](const/error).

### Why is the first line 0 in a plug-in and 1 in a macro?

The plug-in interface is made for C++, where arrays begin at 0. If you show a line number to the user, add 1. See [Positions in the Text (Tutorial)](tutorial/positions).

### How do I find out whether my plug-in slows down EmEditor?

Measure the time in `OnEvents` with `QueryPerformanceCounter`, and write it to the file or window that you use for debugging, not to the document. The function should usually need less than one millisecond for each key. Move other work to [`EVENT_IDLE`](tutorial/events), to a [timer](tutorial/timer), or to a [thread](tutorial/thread).

### Where can I see code that works?

The pages of most [inline functions](macro/index) have an example that was run in EmEditor. The pages of the [messages](message/index) and the [structures](structure/index) have a link to the function. The [tutorials](tutorial/index) show whole plug-ins, and the [samples](samples) are complete projects.

## See Also

- [Plug-in Tutorials](tutorial/index)
- [Plug-in or Macro?](plugin_or_macro)
- [If a Plug-in Does Not Work (Tutorial)](tutorial/troubleshoot)
- [Terms in the Plug-in Reference](terms)
- [If a Plug-in Causes an Error (Tutorial)](tutorial/crash)
- [Writing a Plug-in with an AI (Tutorial)](tutorial/with_ai)
