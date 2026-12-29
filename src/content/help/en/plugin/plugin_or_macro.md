# Plug-in or Macro?

You can extend EmEditor with macros and with plug-ins. Macros are sufficient for most tasks. {{win}}

| | Macro | Plug-in |
| --- | --- | --- |
| Language | JavaScript, VBScript, and others | C++ |
| You need | Only EmEditor | Visual Studio |
| EmEditor Free | You can record and run a macro | Plug-ins are not loaded |
| Change and test | Edit the macro, and run it | Build a DLL, and start EmEditor again |
| Speed | Sufficient for most tasks | Faster when each character or line must be processed |
| Own window | Messages, [input boxes](../macro/tutorial/tutorial_input), and [menus](../macro/tutorial/tutorial_menu) only | Any Windows control, bars, and toolbars |
| Events | Macros can run at [events](../macro/tutorial/tutorial_events) such as opening a file | All [events](event/index), also typing and moving the cursor |
| Sharing | A text file that everybody can read and change | A DLL file |
| EmEditor for Mac | Most macros work | Your own plug-ins do not work |

## Use a Macro If

- the task is a series of commands, a search, or a change of the text
- you want to change it often
- you also use EmEditor for Mac

## Use a Plug-in If

- it must react immediately to typing
- it needs a window with Windows controls
- it uses a C++ library or Windows functions
- it processes very large files character by character

You can also combine them. A macro can run a plug-in with [`ExecutePlugin`](../macro/editor/editor_executeplugin), and a plug-in can run a macro with [`Editor_RunMacro`](macro/editor_runmacro).

## See Also

- [Your First Plug-in (Tutorial)](tutorial/first_plugin)
- [Macro Reference](../macro/index)
- [From a Macro to a Plug-in (Tutorial)](tutorial/from_macro)
- [Sample Plug-ins](samples)
- [Frequently Asked Questions about Plug-ins](faq)
- [Writing a Plug-in with an AI (Tutorial)](tutorial/with_ai)
