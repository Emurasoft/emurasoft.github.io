# Dictionary command

## Summary

Selects this dictionary to check spelling (multiple items).

## Description

Selects this dictionary to check spelling. EmEditor for Windows includes a U.S. English dictionary. Additional dictionaries are available for download at the **[OpenOffice.org wiki](https://wiki.openoffice.org/wiki/Dictionaries)**.

### To add a dictionary

The `.dic` and `.aff` files of a dictionary must have the same name, for example `de_DE.dic` and `de_DE.aff`. Where to copy them depends on the version of EmEditor:

- **Old installer (MSI) and portable versions**: Copy the files into the **Dictionaries** subfolder of the EmEditor folder. For the old installer, this is usually `%LOCALAPPDATA%\Programs\EmEditor\Dictionaries`.
- **Microsoft Store and MSIX versions**: Windows protects the install folder, so use a folder of your own:
  1. Create a folder, for example `C:\Dictionaries`, and copy the files into it.
  2. Select **Customize** on the **Tools** menu, and select the **Edit** page.
  3. Specify the folder in the **Spelling dictionary folder** text box, and click **OK**.

You can also use a folder of your own with the other versions. EmEditor then uses only the dictionaries in this folder. If you also need the included U.S. English dictionary, copy its files into the folder too. To go back to the included dictionary, clear the text box. See [**Edit** page](../../dlg/customize/edit/index).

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
