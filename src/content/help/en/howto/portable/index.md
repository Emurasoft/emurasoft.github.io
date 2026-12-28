# To Use the Portable Version {{win}}

You can use the portable version without installing it, for example from a USB drive. The settings are saved in the folder of EmEditor, so they move with it.

If you use EmEditor on one computer only, we recommend the [other versions](../registration/index), because they update automatically.

## To Start to Use It

1. Download the portable version from the [Download page](https://www.emeditor.com/download/).
2. Extract the ZIP file to a folder where you can save files, such as a folder on your USB drive. Do not use the **Program Files** folder.
3. In this folder, double-click `EmEditor.exe`.
4. To register EmEditor, select [**Registration Information**](../../cmd/help/registration_info) on the **Help** menu.

## What Is Different

| Feature | Portable version |
| --- | --- |
| Settings | In the folder of EmEditor, not in the registry |
| Updates | You install them yourself. |
| AI features | Install the [ChatAI plug-in](https://www.emeditor.com/download-chatai/) first. |
| Tray icon | Available, but it does not appear by itself when Windows starts |
| Start menu, Jump List, and the menu of File Explorer | Not available |
| Import and export of the settings to a registry file | Not available. Copy the folder instead. |

## To Update It

1. Close all the EmEditor windows. If you use the tray icon, close it too.
2. Make a copy of the EmEditor folder.
3. Download the new version, and extract the ZIP file to a new folder.
4. Copy all the files from the new folder to your EmEditor folder, and replace the old files.

Your settings stay the same. If you changed `eeUseIni.ini`, delete this file from the new folder before you copy the files.

## To Keep the Settings in Another Folder

1. Close EmEditor.
2. Open `eeUseIni.ini` in the EmEditor folder with another editor, and type the folder for the settings:

```ini
[IniDir]
IniDir=%UserProfile%\EmEditorSettings
```

3. Save the file in the UTF-16LE encoding with a signature (BOM).

With this folder, each user of the computer has their own settings.

## See Also

- [Installation and Registration Guide](../registration/index)
- [To Update or Uninstall EmEditor](../update/index)
- [To Back Up, Move, or Reset the Settings](../customize/config_backup)
