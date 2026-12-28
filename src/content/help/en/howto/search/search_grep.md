# To Find a String in Files

EmEditor can search all the files in a folder, without opening them.

1. On the **Search** menu, select [**Find in Files**](../../cmd/search/grep), or press **Ctrl+Shift+F** (**⇧⌘F** on a Mac).
2. In the **Find** box, type the text to find.
3. In the **File types** box, type the files to search, such as `*.txt`. To search more than one type, separate them with semicolons: `*.txt;*.log`. To search all the files, type `*.*`.
4. In the **In folder** box, type or select the folder. To include the folders inside it, select the **Look in subfolders** check box.
5. Click **Find**.

EmEditor lists each match with its file name and line number.

## To Open a File from the Results

Move the cursor to a line of the results, and press **F10** (**⌃⌘J** on a Mac). The [**Tag Jump**](../../cmd/edit/tag_jump) command opens the file at that line.

## To Change How the Results Are Shown

- In the **Output as** list, select **Output Bar** to keep the results below your document, or **Document** to show them in a new document that you can save.
- In the **Output options** list, select **Display file names only** if you only need to know which files contain the text.

## If the Text Is Not Found

- Files in different languages can use different [encodings](../../glossary/encoding). In the **Encoding** list, select an encoding instead of **Configured encoding**, and then select the **Detect all** check box.
- Check that the **File types** box includes the file name extension.
- Clear the **Match case** and **Match whole word** check boxes.

## See Also

- [**Find in Files** dialog box](../../dlg/find_in_files/index)
- [To Replace in Files](search_replace_files)
- [To Use Regular Expressions](search_regexp)
- [To Find Text with Different Spellings](search_fuzzy)
