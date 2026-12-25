# To Remove Duplicate Lines

EmEditor can delete repeated lines, or bookmark them so that you can check them first. In a CSV file, you can also compare only certain columns, such as an ID or a phone number.

Removing duplicate lines requires EmEditor Professional.

![A CSV file with bookmarks on the rows whose phone numbers are repeated](../../images/howto_duplicates.webp)

## To delete duplicate lines

On the **Sort** menu, select [**Delete Duplicate Lines**](../../cmd/sort/delete_duplicate). EmEditor keeps the first of the identical lines and deletes the others. The remaining lines stay in their order, so you do not need to sort the document first.

If you select text first, only the selection is checked. To restore the deleted lines, press **Ctrl+Z** (**⌘Z** on the Mac).

## To compare only certain columns

Two rows can be duplicates even though they are not identical, for example when the same customer is entered twice with different spellings.

1. Open the file in a [CSV mode](edit_csv).
2. On the **Sort** menu, select [**Delete/Bookmark Duplicate Lines (Advanced)**](../../cmd/sort/delete_duplicate_advanced).
3. Select **Inspect specified columns only**, and select the check boxes of the columns to compare. If you select two or more columns, the values must be the same in all of them.
4. Click **Delete**.

## To check the duplicates before you delete them

In the same dialog box, click **Bookmark** instead of **Delete**. EmEditor deletes nothing and sets a bookmark on each repeated line. You can then look through the bookmarked lines and decide what to keep.

## To keep only the lines that appear once

In the same dialog box, select **Include all lines of each duplicate**, and click **Delete**. The first of the identical lines is deleted too.

## Tips

- These commands are not available in a read-only document, or while a [filter](../search/search_filter) hides some lines.
- If the document is already sorted, select **Compare adjacent lines only (assume presorted)**.
- To treat "Apple" and "apple" as the same, select **Ignore case**.

## See Also

- [**Delete/Bookmark Duplicate Lines** dialog box](../../dlg/delete_duplicate_advanced/index)
- [To Sort Lines or CSV Rows](edit_sort)
