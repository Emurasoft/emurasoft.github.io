# To Save and Reopen Your Open Files (Workspaces)

A workspace remembers which files are open, the cursor positions, and the bookmarks. It can also keep unsaved changes and untitled documents. Use workspaces to continue where you stopped, or to switch between projects.

## To Reopen the Files from the Last Time

By default, EmEditor saves the workspace when you close it. The next time you start EmEditor, click **Restore Previous Workspace** in the Start window, or select **Workspace** \> [**Restore Default Workspace**](../../cmd/file/load_workspace) on the **File** menu.

![Restore Previous Workspace in the Start window](../../images/howto_workspace.webp)

## To Reopen the Files Automatically

1. On the **Tools** menu, select **Customize**, and open the [**Workspace** page](../../dlg/customize/workspace/index). {{pro}}
2. In **Automatic workspace**, select **Save and restore**. To keep the Undo history too, select **Save, restore and keep undo information**.

## To Close EmEditor without Saving Each File

When EmEditor asks whether to save the changes, click **Save Workspace**. EmEditor keeps the unsaved changes and untitled documents in the workspace, and shows them again when you restore it. The files on the disk do not change until you save them.

To do this every time without being asked, select **Save, Restore and Keep Undo Information, and No Prompt to Save Files** in **Automatic workspace**. {{pro}}

The unsaved text exists only in the workspace, so save important documents as files.

## To Save a Workspace for Each Project

1. Open the files of the project.
2. On the **File** menu, select **Workspace** \> [**Save Workspace As**](../../cmd/file/workspace_save_as), and enter a file name.
3. To return to the project, select **Workspace** \> [**Open Workspace**](../../cmd/file/workspace_open), or select the workspace from the list of recent ones.

**Open Workspace** closes the documents that are open now. To keep them open, hold down **Ctrl** while you select the command.

## Tips

- By default, a workspace does not include documents with more than 10 million lines. You can change this limit on the **Workspace** page. {{pro}}
- To be ready for a power failure, select **Save workspace periodically** on the **Workspace** page. {{pro}}

## See Also

- [**Workspace** page](../../dlg/customize/workspace/index)
- [**File** commands](../../cmd/file/index)
- [To Use Tabs](../window/window_tab)
- [To Change How EmEditor Starts](../customize/start_window)
