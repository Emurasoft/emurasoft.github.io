# External Tool Examples

In the examples below, **Icon file** is the file to specify in **Sample icon from this file** after you check **Custom icon** in the [**External Tool Properties** dialog box](../../dlg/tools/properties/index).

- Open **Microsoft Edge**

**Command**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

**Arguments**: "$(Path)"

**Initial folder**: $(Dir)

**Icon file**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

Check **Save file**

- Open **Explorer**

**Command**: %WinDir%\\explorer.exe

**Arguments**: $(Dir)

**Initial folder**: $(Dir)

**Icon file**: %WinDir%\\explorer.exe

- Open **Command Prompt**

**Command**: %WinDir%\\system32\\cmd.exe

**Arguments**: $(Dir)

**Initial folder**: $(Dir)

**Icon file**: %WinDir%\\system32\\cmd.exe

- Compile by **Visual C++**

**Command**: %WinDir%\\system32\\cmd.exe

**Arguments**: /k "C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\VC\\Auxiliary\\Build\\vcvars64.bat"&&cl $(Path)

**Initial folder**: $(Dir)

**Icon file**: C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE\\devenv.exe

Check **Save file**

- Run associated program

**Command**: $(Path)

**Arguments**:

**Initial folder**: $(Dir)

**Icon file**:

Check **Save file**

- Search **Google** for a word at cursor or a selected text.

**Command**: https://www.google.com/search?q=$(CurText)

**Arguments**:

**Initial folder**:

**Icon file**:

You can use the following predefined arguments in **Command**, **Arguments**, and **Initial folder**.

$(Path) The full path name of the file.

$(Dir) The folder name of the file.

$(Filename) The file name without its extension.

$(Ext) The file name extension.

$(CurLine) The logical line number of the cursor.

$(CurText) The selected text if selected, or the word at the cursor if not
selected.

You can also specify environment variables, such as %WinDir%
