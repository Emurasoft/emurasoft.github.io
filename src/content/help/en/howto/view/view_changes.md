# To See the Lines That You Changed

EmEditor shows a colored bar at the left of each line that you changed. After you save the file, the bar gets another color.

| Color of the bar | Meaning |
| --- | --- |
| The color of **Vertical indicator - Changed lines** | You changed the line, but did not save it yet. |
| The color of **Vertical indicator - Saved lines** | You changed the line, and saved it. |

The same colors are on the vertical scroll bar, so that you can see where the changes are in a long document. {{pro}}

## To Show or Hide the Bars

1. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize).
2. For the bars at the left, open the [**Marks** page](../../dlg/properties/marks/index), and select **Highlight changed/saved lines**.
3. For the scroll bar, open the [**Scroll** page](../../dlg/properties/scroll/index), and select **Changes**.
4. Click **OK**.

To change the colors, use the **Display** page. See [To Change Colors](view_color).

## To See What You Changed

- To see your changes one after another, press **Ctrl+Z** (**⌘Z** on a Mac) to undo them. See [To Undo or Redo an Edit](../edit/edit_undo).
- To compare the document with an older copy, open both files. See [To Compare Two Documents](../edit/edit_compare). To keep older copies, see [To Create Backups](../file/file_backup).
- To see the changes since the last commit in Git, use the CommitList plug-in. See [To Use CommitList Plug-in](../plugin/plugin_commit_list).

## See Also

- [To Save a File](../file/file_save)
- [To Show the Minimap](view_minimap)
