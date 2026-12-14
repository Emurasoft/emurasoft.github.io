# EmEditor for Mac

EmEditor for Mac is the macOS version of EmEditor. It shares the document engine of EmEditor for Windows, so large files, Fast View mode, CSV, find and replace, filters, sort, compare, macros, and most other features work the same way on both platforms. The rest of this help describes EmEditor for Windows; the pages of this section describe what is different on a Mac.

```{toctree}
:maxdepth: 1
mac_differences
mac_shortcuts
mac_commandline
mac_files_permissions
mac_settings
mac_macros
mac_registration
```

## System requirements

- macOS 26 or later
- A Mac with Apple silicon

## To install EmEditor

1. Download the disk image (`emeditor-<version>.dmg`) from the [EmEditor download page](https://www.emeditor.com/download/).
2. Open the disk image, and drag **EmEditor** to the **Applications** folder.
3. Open **EmEditor** from the **Applications** folder.

To use the `emeditor` command in Terminal, see [To Use the emeditor Command in Terminal](mac_commandline).

## To update EmEditor

EmEditor checks for updates automatically. The second time you start EmEditor, it asks whether you want this. To check now, select **Check for Updates** on the **EmEditor** menu.

The [**Update** page](../../dlg/customize/update/index) of the **Customize** dialog box has the options **Automatically check for updates**, **Automatically install on exit**, **Include preview versions**, and **Check frequency**. The options about the downloads folder and log files are not available on a Mac.

## To open the settings

Select **Settings** on the **EmEditor** menu (⌘,) or **Customize** on the **Tools** menu. Both open the **Customize** dialog box. To change the settings of a configuration, select **Properties for Current Configuration** on the **Tools** menu (⌥⌘,).

## Language

EmEditor uses the first of your preferred languages in macOS that it supports, or English. To use another language, select it on the [**Language/Icon** page](../../dlg/customize/lang/index) of the **Customize** dialog box or in the Start window, and restart EmEditor.

## To uninstall EmEditor

1. If this Mac is registered, select **Registration Information** on the **Help** menu and click **Unregister**, so that the license can be used on another device.
2. Quit EmEditor, and move **EmEditor** from the **Applications** folder to the Trash.

The settings stay in the folder `~/Library/Containers/com.emurasoft.emeditor`. Delete this folder if you no longer need them.
