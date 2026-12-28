# To Use External Tools

An external tool is another program that you start from EmEditor, such as a web browser or a compiler. EmEditor can give it the name of the current file or the selected text.

1. On the **Tools** menu, select **External Tools**, and select [**Customize Tools**](../../cmd/tools/customize_tools).
2. Click **New**.
3. Type a name in **Title**.
4. In **Command**, specify the program. To select the file, click the **...** button.
5. In **Arguments**, specify what to give to the program. Click the **\>** button to insert an item, such as the path of the file.
6. If the program reads the file, select **Save file**, so that EmEditor saves your changes first.
7. To see the output of the program in EmEditor, select **Use Output Bar**.
8. Click **OK**.

To run the tool, select its name in **External Tools** on the **Tools** menu. To show the tools as buttons, select **Toolbars** on the **View** menu, and select [**Tools**](../../cmd/view/show_tools_bar).

If a tool that uses the Output Bar does not end, press **Ctrl+Break**. {{win}}

## Examples

These examples are for Windows. On a Mac, see [Files, Folders, and Permissions on a Mac](../mac/mac_files_permissions).

| Tool | **Command** | **Arguments** | **Save file** |
| --- | --- | --- | --- |
| Microsoft Edge | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | `"$(Path)"` | Select |
| Command Prompt in the folder of the file | `%WinDir%\system32\cmd.exe` | `/k cd /d "$(Dir)"` | |
| Python | `py.exe` | `"$(Path)"` | Select |
| Visual C++ | `%WinDir%\system32\cmd.exe` | `/k ""C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat" && cl "$(Path)""` | Select |
| The program that Windows uses for the file | `$(Path)` | | Select |
| Google search for the selected text | `https://www.google.com/search?q=$(CurText)` | | |

In **Initial folder**, type `$(Dir)` to run the program in the folder of the file.

For Python, also select **Use Output Bar** to see the result in EmEditor.

## Arguments That You Can Use {#arguments}

| Argument | Meaning |
| --- | --- |
| `$(Path)` | The path of the file |
| `$(Dir)` | The folder of the file |
| `$(Filename)` | The file name without the extension |
| `$(FilenameEx)` | The file name with the extension |
| `$(Ext)` | The extension |
| `$(SelText)` | The selected text |
| `$(CurText)` | The selected text, or the word at the cursor if no text is selected |
| `$(SelOrDoc)` | The selected text, or the whole document if no text is selected |
| `$(WordText)` | The word at the cursor |
| `$(LineText)` | The line at the cursor |
| `$(DocText)` | The whole document |
| `$(CurLine)`, `$(CurCol)` | The line number and the column number of the cursor |
| `$(Lines)` | The number of lines |
| `$(FirstLine)` | The first line of the document |
| `$(ActiveString)` | The string at the cursor that is shown as a link or in color |
| `$(CsvColumns)` | The number of CSV columns |
| `$(TabSize)`, `$(IndentSize)` | The tab size and the indent size |
| `$(Clipboard)` | The text on the Clipboard |
| `$(AppDir)`, `$(AppDrive)` | The folder and the drive of EmEditor |
| `$(AppVersion)` | The version of EmEditor |

You can also use environment variables, such as `%WinDir%`.

## See Also

- [**External Tool Properties** dialog box](../../dlg/tools/properties/index)
- [To Jump to a Line in Another File](../edit/edit_tagjump)
- [To Search the Web for a Word](../search/search_web)
