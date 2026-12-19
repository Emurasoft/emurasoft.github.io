# Dictionary command

## Summary

Selects this dictionary to check spelling (multiple items).

## Description

Selects this dictionary to check spelling. EmEditor for Windows includes a U.S. English dictionary. Additional dictionaries are available for download at the **[OpenOffice.org wiki](https://wiki.openoffice.org/wiki/Dictionaries)**.

### To add a dictionary

The `.dic` and `.aff` files of a dictionary must have the same name, for example `de_DE.dic` and `de_DE.aff`. Where to copy them depends on the version of EmEditor:

- **Old installer (MSI) and portable versions**: Copy the files into the **Dictionaries** subfolder of the EmEditor folder. For the old installer, this is usually `%LOCALAPPDATA%\Programs\EmEditor\Dictionaries`.
- **Microsoft Store and MSIX versions**: Windows protects the install folder, so use a folder of your own:
  1. Create a folder, for example `C:\Dictionaries`, and copy the files into it. Use only English letters and numbers in the folder path.
  2. Close EmEditor, run Registry Editor, and open `HKEY_CURRENT_USER\Software\EmSoft\EmEditor v3\Common`.
  3. Create a string value named `DicFolder`, and set it to the path of the folder.
  4. Start EmEditor again. EmEditor then uses only the dictionaries in this folder. To go back to the included dictionary, delete the `DicFolder` value.

## How to Run

- Default Menu: **Edit** \> **Spelling** \> **Dictionaries** \> **(Dictionaries)**
- [All Commands](../tools/all_commands): **Edit** \> **Spelling** \> **Dictionaries** \> **(Dictionaries)**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
From EEID_SELECT_DICTIONARY through EEID_SELECT_DICTIONARY + 255 (from 22016 through 22016 + 255)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22016 + i);  // i is an integer from 0 through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22016 + i  ' i is an integer from 0 through 255
```
