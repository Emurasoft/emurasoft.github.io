# Testing a Plug-in Automatically (Tutorial)

After each change, you should check that the plug-in still works with all kinds of text. A macro can do this for you in a few seconds. {{win}}

## The Macro

This macro checks the first example of [Reading and Changing Text (Tutorial)](text). The example encloses the selected text in quotation marks. Save the macro as `test.jsee`, in UTF-8 with a signature.

```js
#language = "V8"
// Runs the plug-in with several texts, and writes the result to a file.
const FOLDER = ScriptFullName.replace(/[^\\]*$/, "");   // the folder of this macro
const PLUGIN = FOLDER + "x64\\Debug\\MyPlugin.dll";
const RESULT = FOLDER + "result.txt";
let strLog = "";
let nFailed = 0;

function test(strName, strText, strExpected) {
  editor.NewFile();
  document.write(strText);
  document.selection.SelectAll();
  editor.ExecutePlugin(PLUGIN, eePluginAbsolutePath);
  const bOK = (document.Text == strExpected);
  if (!bOK) nFailed++;
  strLog += `${bOK ? "OK    " : "FAILED"} ${strName}\r\n`;
  if (!bOK) strLog += `  expected: ${strExpected}\r\n  result:   ${document.Text}\r\n`;
  document.Saved = true;   // no question when the document is closed
  document.close();
}

test("one word", "abc", "\"abc\"");
test("Japanese", "日本語", "\"日本語\"");
test("two lines", "a\r\nb", "\"a\r\nb\"");

editor.NewFile();
document.write(strLog + `failed: ${nFailed}\r\n`);
document.Save(RESULT);
editor.ExecuteCommandByID(4119);   // closes all documents and EmEditor
```

The macro expects the DLL file in the folder `x64\Debug` below its own folder. If your project creates it in another folder, change `PLUGIN`. The flag `eePluginAbsolutePath` is necessary because the DLL is not in the `PlugIns` folder of EmEditor.

The function `test` creates a document with a text, selects all, runs the plug-in, and compares the document with the expected text. The file `result.txt` then contains a line for each test:

```text
OK     one word
OK     Japanese
OK     two lines
failed: 0
```

## Run the Macro

1. Build the plug-in, and add it once with [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins). `ExecutePlugin` finds only plug-ins that are in this list.
2. Run this command:

```text
"C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

3. When EmEditor closes, open `result.txt`.

`/sp` starts EmEditor as a separate process, so the test does not change the documents that you have open. `/mf` runs the macro. If you add the command to **Build Events > Post-Build Event** in the project settings of Visual Studio, the test runs after each build.

## What You Should Test

- an empty document, and an empty line
- a selection of several lines, and no selection
- characters such as emoji, which consist of two `WCHAR`
- a file with LF newlines, and a CSV file
- **Undo** after the plug-in ran

A plug-in that opens a message box or a dialog box stops the test. Let the plug-in show the box only if the user runs it. A macro can send a message instead, with the flag `eePluginUserMessage` of [`ExecutePlugin`](../../macro/editor/editor_executeplugin). See [Exchanging Data with Macros and Plug-ins (Tutorial)](messages).

## Test the Calculations Separately

Put the parts that do not need EmEditor, such as the conversion of a string, into functions with `std::wstring` parameters. A normal test project can then check them without EmEditor. The sample [CharacterCount](https://github.com/Emurasoft/CharacterCount) does this with GoogleTest.

## See Also

- [Building and Debugging (Tutorial)](build_debug)
- [If a Plug-in Does Not Work (Tutorial)](troubleshoot)
- [Run a Macro from the Command Line (Tutorial)](../../macro/tutorial/tutorial_commandline)
- [Building from the Command Line (Tutorial)](command_line)
