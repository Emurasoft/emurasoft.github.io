# To Compare Two Documents

EmEditor shows two documents side by side and highlights the differences. You can jump between the changes, copy a change to the other document, and save the result as a report.

![Two documents compared side by side, with changed, added, and missing lines in different colors](../../images/howto_compare.webp)

Changed, added, and missing lines are displayed in different colors. In a changed line, the characters that differ are darker.

## To Compare Documents

1. Open the two documents. If other documents are open, click the tabs of the two documents that you want to compare, one after the other.
2. On the **Compare** menu, select the [first command](../../cmd/diff/compare_direct). Its name shows the two documents that will be compared.

To end the comparison, select [**Reset to Normal Mode**](../../cmd/diff/compare_reset) on the **Compare** menu.

To compare two files from the command line, use the `/cmp` option:

```
emeditor /cmp "C:\Data\old.txt" "C:\Data\new.txt"
```

## To Compare with Options

On the **Compare** menu, select [**Compare with Options**](../../cmd/diff/compare_options). The wizard lets you select: {{pro}}

- the two documents, and which of them is the first one
- the differences to ignore, such as spaces, case, newline characters, comments, and encodings
- the **Quality** of the comparison, from **Rough (faster)** to **Precise (slower)**
- whether the documents are in one split window or in two windows, and whether they scroll together
- whether to generate a report

For all the options, see the [**Compare Files** wizard](../../dlg/compare_wizard/index).

To use the same options the next time, select **Save options** on the last page. The options to ignore differences are also on the **Compare** menu, so that you can change them while you are comparing.

## To Jump Between Changes

| Command | Windows | Mac |
| --- | --- | --- |
| [**Next Change**](../../cmd/diff/compare_next) | F7 | ⌃⌘↓, F7 |
| [**Previous Change**](../../cmd/diff/compare_prev) | Shift+F7 | ⌃⌘↑, ⇧F7 |
| [**Next Changed Character**](../../cmd/diff/compare_next_char) | Ctrl+F7 | ⌘F7 |
| [**Previous Changed Character**](../../cmd/diff/compare_prev_char) | Ctrl+Shift+F7 | ⇧⌘F7 |
| [**Rescan**](../../cmd/diff/compare_rescan) (compare again) | F5 | F5 |

You can also click the arrow buttons in the title above each document. To set a bookmark on every changed line, select [**Bookmark Changes**](../../cmd/diff/compare_bookmark) on the **Compare** menu.

## To Copy Changes to the Other Document

Start in the document that has the text you want to keep.

- To copy one change, place the cursor on the change, and select [**Copy to Other**](../../cmd/diff/copy_to_other) on the **Compare** menu. EmEditor compares the documents again.
- To copy all the changes, select [**Copy All to Other**](../../cmd/diff/copy_all_to_other). The comparison ends, and the document that you copied from is closed.

These commands are available only when the documents are side by side in the same window, and the other document is not read-only.

## To Save the Differences as a Report

While you are comparing, select [**Generate Report**](../../cmd/diff/compare_generate_report) on the **Compare** menu. {{pro}}

## To Scroll Two Documents Together

To read two documents side by side without comparing them, select [**Synchronize Scrolling Directly**](../../cmd/diff/sync_scroll_direct) on the **Compare** menu. To only display them side by side, select [**Split View**](../../cmd/diff/split_view_direct).

## Tips

- If the lines differ only in indentation, select [**Ignore Leading Spaces**](../../cmd/diff/ignore_lead_space). {{pro}}
- Documents in Fast View mode can be compared after all the lines are found. **Ignore Comments**, **Copy to Other**, and **Copy All to Other** are not available for them.
- To change the colors, use the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of configuration properties.

## See Also

- [**Compare** commands](../../cmd/diff/index)
- [Command line options](../file/file_commandline)
- [To See the Lines That You Changed](../view/view_changes)
