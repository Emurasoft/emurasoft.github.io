# To Replace in Files

You can replace text in all the files of a folder without opening them.

1. On the **Search** menu, select [**Replace in Files**](../../cmd/search/replace_in_files), or press **Ctrl+Shift+H** (**⌥⇧⌘F** on a Mac).
2. Type the text in **Find**, and the new text in **Replace with**.
3. In **File types**, type the files to change, such as `*.txt;*.html`.
4. In **In folder**, specify the folder. To include the folders in it, select **Look in subfolders**.
5. To see what will change, click **Find** first.
6. Click **Replace All**.

## To Be Able to Go Back

EmEditor changes the files at once, and you cannot undo this. Before you click **Replace All**, select one of these check boxes:

- **Save backups** keeps a copy of each original file in the folder that you specify in **Backup folder**.
- **Keep modified files open** does not save the changes. EmEditor opens the changed files, so that you can check them. To keep the changes, [save and close all](../file/file_saveallexit). To cancel them, close the documents without saving.

## See Also

- [**Replace in Files** dialog box](../../dlg/replace_in_files/index)
- [To Find a String in Files](search_grep)
- [To Replace a String](search_replace)
