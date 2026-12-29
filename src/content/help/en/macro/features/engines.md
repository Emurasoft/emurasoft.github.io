# JScript and V8 (Features) {{win}}

EmEditor for Windows can run a JavaScript macro on one of two engines: JScript, which is the default, or V8. EmEditor for Mac has its own JavaScript engine, and does not run a macro with `#language = "V8"`. See [Macros on a Mac](../../howto/mac/mac_macros).

## Which Engine to Use

| | JScript | V8 |
| --- | --- | --- |
| Language | JavaScript of Internet Explorer 8 (JScript 5.8) | The JavaScript of a modern web browser |
| `let`, `const`, `=>`, template literals, `class`, `async` | No | Yes |
| `map`, `filter`, `trim`, `Promise` | No | Yes |
| `ActiveXObject` for Windows objects, such as `Scripting.FileSystemObject` | Yes | No |
| `fetch` | No | Yes |
| Can run [asynchronously](../directive/async) | Yes | No |
| Upper case and lower case | A mistake in a name of EmEditor is often accepted, such as `redraw` | `Redraw` must be written exactly |
| Requires | Nothing | Microsoft Edge WebView2 |

- Use JScript if the macro uses files or other Windows objects through `ActiveXObject`.
- Use V8 for everything else, especially if you copy modern JavaScript from a web page or an AI.

If WebView2 is not available, EmEditor runs the macro on JScript.

## To Select the Engine

Write the engine in the first line of the macro:

```javascript
#language = "V8"
```

or

```javascript
#language = "JScript"
```

A macro without this line runs on the engine that is selected in **Use V8 as the JavaScript engine** on the [**Options** page](../../dlg/macro_customize/options/index) of **Customize Macros**. If you give a macro to other people, always write the line, because their setting can be different.

## Notes for V8

- **Names of EmEditor.** The names of the [`Window` object](../window/index), such as `status`, `Top`, `Width`, `document`, or `editor`, can also be keys, such as `{ status: 1 }`, or the names of your own variables and functions. In the function or block that declares such a variable, the name means your variable, not the one of EmEditor.
- **Names in Version 26.5.3 and earlier.** In these versions, a V8 macro cannot use the names above as keys without quotation marks or as names of variables, and they are also changed in plain text between backquotes: `` `the document` `` becomes `` `the __ee.document` ``. If a macro must also run on these versions, write `{ "status": 1 }`, use other names for variables, and put such text in quotation marks.
- **Syntax errors.** EmEditor shows a message with the reason and the line. In Version 26.5.3 and earlier, or with a very old version of WebView2, the macro ends without a message.
- **Collections.** `for...of` does not work with the collections of EmEditor, such as `editor.Documents`. Use `Count` and `Item`, or the `Enumerator` object.
- **Asynchronous code.** After the last line, the macro ends and does not wait for `await` or `setTimeout`. Set the [`KeepRunning` property](../shell/keep_running) to `true` to wait.

## See Also

- [\#language directive (Script Directives)](../directive/language)
- [Get Data from the Web (Tutorial)](../tutorial/tutorial_fetch)
- [Windows Script Host (Features)](windows_scripting_host)
- [Change a VBScript Macro to JavaScript (Tutorial)](../tutorial/tutorial_vbscript)
