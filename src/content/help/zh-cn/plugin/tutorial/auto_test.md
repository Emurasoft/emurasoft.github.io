# 自动测试插件 (教程)

每次更改之后，都应该检查插件是否仍能正确处理各种文本。宏可以在几秒钟内为你完成这项工作。 {{win}}

## 宏

下面的宏检查[读取和更改文本 (教程)](text)中的第一个示例。该示例在所选文本的两侧加上引号。请将宏以 `test.jsee` 为名称保存为带签名的 UTF-8。

```js
#language = "V8"
// 用多个文本运行插件，并将结果写入文件。
const FOLDER = ScriptFullName.replace(/[^\\]*$/, "");   // 此宏所在的文件夹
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
  document.Saved = true;   // 关闭文档时不询问
  document.close();
}

test("one word", "abc", "\"abc\"");
test("Japanese", "日本語", "\"日本語\"");
test("two lines", "a\r\nb", "\"a\r\nb\"");

editor.NewFile();
document.write(strLog + `failed: ${nFailed}\r\n`);
document.Save(RESULT);
editor.ExecuteCommandByID(4119);   // 关闭所有文档和 EmEditor
```

此宏假定 DLL 文件位于宏所在文件夹下的 `x64\Debug` 文件夹中。如果你的项目在其他文件夹中生成该文件，请更改 `PLUGIN`。由于 DLL 不在 EmEditor 的 `PlugIns` 文件夹中，因此需要 `eePluginAbsolutePath` 标志。

函数 `test` 创建包含文本的文档，选择全部文本，运行插件，然后将文档与预期的文本进行比较。之后，文件 `result.txt` 中每项测试各占一行：

```text
OK     one word
OK     Japanese
OK     two lines
failed: 0
```

## 运行宏

1. 生成插件，并用 [**自定义插件**](../../cmd/tools/customize_plug_ins) 添加一次。`ExecutePlugin` 只能找到此列表中的插件。
2. 运行以下命令：

```text
"C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

3. EmEditor 关闭后，打开 `result.txt`。

`/sp` 会将 EmEditor 作为单独的进程启动，因此测试不会更改你已打开的文档。`/mf` 会运行宏。如果将该命令添加到 Visual Studio 项目设置的 **生成事件 > 生成后事件** 中，每次生成之后都会运行测试。

## 应该测试的内容

- 空文档和空行
- 选择多行的情况，以及没有选择任何内容的情况
- 由两个 `WCHAR` 组成的字符，例如表情符号
- 换行符为 LF 的文件，以及 CSV 文件
- 插件运行之后的 **撤消**

如果插件打开消息框或对话框，测试就会停止。请仅在用户运行插件时才显示它们。宏可以改为使用 [`ExecutePlugin`](../../macro/editor/editor_executeplugin) 的标志 `eePluginUserMessage` 来发送消息。请参阅[与宏和其他插件交换数据 (教程)](messages)。

## 单独测试计算部分

请将不需要 EmEditor 的部分（例如字符串的转换）写成使用 `std::wstring` 参数的函数。这样，普通的测试项目无需 EmEditor 就可以检查这些函数。示例 [CharacterCount](https://github.com/Emurasoft/CharacterCount) 就是用 GoogleTest 这样做的。

## 另请参阅

- [生成和调试 (教程)](build_debug)
- [如果插件无法正常工作 (教程)](troubleshoot)
- [从命令行运行宏 (教程)](../../macro/tutorial/tutorial_commandline)
- [从命令行生成 (教程)](command_line)
