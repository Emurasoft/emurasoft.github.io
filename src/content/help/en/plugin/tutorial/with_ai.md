# Writing a Plug-in with an AI (Tutorial)

An AI app can write a plug-in for you, or help you with a part of it. But many AI models know little about the functions of EmEditor, and then they invent names. This page shows how to give the AI the correct information, and what to check. {{win}}

## Give the AI the Documentation

- Connect the [EmEditor Help Pages MCP server](../../howto/mcp/index) to your AI app. The AI can then search and read all pages of this help. You do not need an account for it. In [Chat with AI](../../howto/plugin/plugin_chat_with_ai), it is already built in.
- Give the AI the files `plugin.h` and `etlframe.h` of the [plug-in library](https://github.com/Emurasoft/emeditor-plugin-library). They contain all functions, structures, and constants. If the AI app works in the folder of the project, it finds them there.
- Begin with a project that works. Create the plug-in of [Your First Plug-in (Tutorial)](first_plugin) yourself, or ask the AI to do exactly the steps of that page.

## Rules for the AI

Many AI apps read a file with rules in the folder of the project, for example `AGENTS.md` or `CLAUDE.md`. You can use these rules:

```text
- This is a plug-in for EmEditor (64-bit Windows, C++17, Unicode).
- Use only functions and constants that are in plugin.h and etlframe.h. Do not invent names.
- Read the page of a function in the EmEditor help before you use it.
- In a plug-in, lines and columns begin at 0. In a macro, they begin at 1.
- Do not show a message box in OnEvents. Leave OnEvents at once for other events.
- Stop threads and timers, and close windows, when EVENT_CLOSE_FRAME comes.
- Exceptions must not leave OnCommand, OnEvents, and the other functions of the class.
- Build with: cmake --build build --config Release
```

The build command is explained in [Building from the Command Line (Tutorial)](command_line). With it, the AI can build the plug-in, read the errors, and correct them.

## Describe the Task

Describe exactly what the plug-in does, and also the special cases. For example:

```text
Write OnCommand for my EmEditor plug-in. It sorts the words of the selected text in alphabetical order.
- The words are separated by a comma and a space.
- If nothing is selected, use the current line.
- Ignore the difference between uppercase and lowercase letters.
- One Undo must restore the old text.
- If the document is read-only, show a message on the status bar.
```

If the task is only a change of the text, a macro is often enough, and you can test it without a compiler. See [Plug-in or Macro?](../plugin_or_macro).

## Check the Result

Read the code before you run it. A plug-in can do everything that your user account can do. Pay attention to these points:

- Does each function exist in `plugin.h`? The compiler finds a name that does not exist, but not a wrong meaning of a parameter.
- Is each buffer large enough? Many functions return the size if the buffer is 0. See [Reading and Changing Text (Tutorial)](text).
- Does the code check the return values?
- Does the plug-in still work with an empty document, without a selection, and with a very large file?
- Does the code send text to a service, delete files, or start programs, although you did not ask for it?

Test the plug-in with a copy of your files, and write a [test macro](auto_test). The AI can write the test macro too, but decide yourself which results are correct.

## Ask the AI about an Error

If the plug-in does not work, give the AI the exact text of the error message and the part of the code. If EmEditor displays an error of the plug-in, the lines after `Stack` in the [crash report](crash) help. Remove paths and names that are private.

## See Also

- [Your First Plug-in (Tutorial)](first_plugin)
- [Building from the Command Line (Tutorial)](command_line)
- [Testing a Plug-in Automatically (Tutorial)](auto_test)
- [AI](../../howto/ai/index)
