# To Move and Sync Settings on a Mac

EmEditor for Mac keeps its settings in files of its own, not in a registry. You can export and import them, import the settings of EmEditor for Windows, and keep the settings of several computers the same through a sync folder.

## Where the settings are kept

The settings are in this folder:

```text
~/Library/Containers/com.emurasoft.emeditor/Data/Library/Application Support/EmEditor
```

The folder contains `Settings.json`, one file for each configuration in `Configurations`, and the folders for backups, workspaces, and macros. EmEditor for Mac does not have the portable (INI file) setup of EmEditor for Windows.

## To export and import the settings of EmEditor for Mac

1. Select **Import and Export** on the **Tools** menu.
2. Select **Export all settings to a file** or **Import all settings from a file**, and click **Next**.
3. Specify the file. The default name of an exported file is `EmEditor Settings.json`.

The file does not include the histories, the recorded macro, the workspace, or the license. When you import a file, EmEditor replaces the settings, closes its documents, and restarts.

## To import the settings of EmEditor for Windows

1. On Windows, export the settings with **Import and Export** on the **Tools** menu to a registry file (.reg). If EmEditor for Windows uses INI files, you can use `eeCommon.ini` and `eeConfig.ini` instead.
2. Copy the file or files to the Mac.
3. On the Mac, select **Import and Export** on the **Tools** menu, select **Import settings from EmEditor for Windows (a .reg file or INI files)**, and specify the file or its folder.

EmEditor merges the settings that both platforms have: the common options, the configurations, CSV formats, markers, active strings, file associations of configurations, URI schemes, batch lists, AI prompts, snippets, and the lists of the **Menus** page.

These settings are not imported, because they depend on Windows: fonts, paths, external tools, keyboard shortcuts, toolbars, macros, language servers, and the newline of new files.

## To sync the settings

The [**Sync** page](../../dlg/customize/sync/index) of the **Customize** dialog box works as on Windows. {{pro}}

1. Select the **Sync settings** check box.
2. Click **...** next to **Network folder**, and select a folder that all computers can reach: a folder of a server, or a folder of a cloud drive such as iCloud Drive or Dropbox. Selecting the folder in this dialog gives EmEditor permission to use it.

If the folder already has settings from another computer, EmEditor asks whether to use the settings in the Sync folder or to replace the Sync folder with the settings of this Mac.

EmEditor for Mac receives the settings when it starts, when the Mac wakes, and at the monitor interval. It sends them when you switch to another app, when the Mac goes to sleep, and when you quit EmEditor.

### Between two Macs

Everything that **Import and Export** exports is synced, including keyboard shortcuts and toolbars. The settings of plug-ins and the snippets of the Snippets plug-in are synced when **Include supported plug-ins** is selected. The favorites, macros, the options of the **Sync** page itself, **Enable AI**, the printer setup, and the layout of the bars are not synced.

### Between a Mac and a Windows computer

EmEditor for Windows and EmEditor for Mac can use the same sync folder. The options and configurations that both platforms have are synced, together with CSV formats, markers, active strings, file associations of configurations, batch lists, AI prompts, and snippets.

These settings stay on each platform: fonts, paths, colors of configurations, keyboard shortcuts, toolbars, the newline of new files, language servers, and the settings that only one platform has.
