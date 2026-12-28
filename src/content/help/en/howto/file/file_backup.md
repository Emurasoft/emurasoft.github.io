# To Create Backups

EmEditor can keep the previous version of a file each time you save it.

1. On the **Tools** menu, select [**Properties for All Configurations**](../../cmd/tools/all_prop), and open the [**Backup** page](../../dlg/properties/backup/index).
2. Select where to keep the previous version:
   - **Use Recycle Bin for backup** moves it to the Recycle Bin (Trash on a Mac).
   - **Save backups to backup folder** keeps it in the folder that you type in the **Backup folder** box.
3. If you use a folder, select the **Rename if the file name already exists** check box to keep all the versions instead of only the last one.
4. Click **OK**.

If you type a name without a path, such as `backup`, EmEditor uses a folder with this name next to each file.

Network drives and removable disks have no Recycle Bin. Select the **Save to backup folder if the Recycle Bin is not available** check box to keep backups of these files too.

## See Also

- [To Save Files Automatically](file_auto_save)
- [**Backup** page](../../dlg/properties/backup/index)
