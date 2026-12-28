# To Split or Combine Files

EmEditor can split a large file into smaller files, or combine two or more files into one. The original files stay as they are.

Splitting and combining files requires EmEditor Professional.

![The first page of the Split a File wizard](../../images/howto_split.webp)

## To Split a File

1. On the **Tools** menu, select [**Split a File**](../../cmd/tools/split_to_files).
2. Select **Current document**, or select **Specify a file** to split a file without opening it.
3. Select where to split: **Every specified number of lines**, or **Before every bookmarked line**. Click **Next**.
4. If you want, enter text to add to the top or bottom of each new file. For a CSV file, select **Repeat the first line as a header**, so that each file starts with the column names. Click **Next**.
5. Specify the folder and the file name of the new files, and finish the wizard.

## To Start a New File at Certain Text

To split at each chapter or date, for example, set bookmarks on those lines first.

1. In the [**Find** dialog box](../../dlg/find/index), type the text, and click **Bookmark**.
2. Split the document, and select **Before every bookmarked line**.

## To Combine Files

1. On the **Tools** menu, select [**Combine Files**](../../cmd/tools/combine_files).
2. Select **Currently open documents**, or select **Existing files** and click **Add** to add the files.
3. Clear the check boxes of the files to leave out. To change the order, use **Up** and **Down**. Click **Next**.
4. Specify the file name, the encoding, and the newline characters of the new file.
5. For CSV files with the same columns, select **Remove the first line from all documents except the first document**, so that the column names appear only once.
6. Finish the wizard.

To combine only certain lines, set bookmarks on them, and select **Bookmarked lines only**.

## Tips

- You do not need to split a file to open it. EmEditor opens very large files in [Fast View mode](file_fast_view).
- To match the rows of two CSV files by an ID or another column, use [**Join**](../../cmd/csv/join_csv).
- Both wizards can open the new files and run a macro on them.

## See Also

- [**Split a File** wizard](../../dlg/split_to_files/index)
- [**Combine Files** wizard](../../dlg/combine_files/index)
- [To Read a Log File](file_log)
