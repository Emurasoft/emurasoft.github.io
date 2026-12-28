# To Find Invisible Characters

A document can contain characters that you cannot see, such as a zero width space. They can cause errors in a program or a search that finds nothing.

1. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**Character Check** page](../../dlg/properties/char_check/index).
2. Select **Warn about invisible characters** and **Warn about control characters**, and click **OK**.
3. To go to the next character, press **F9**. To go back, press **Shift+F9** (**⇧F9** on a Mac).

EmEditor shows these characters in the color of **Warning characters**. To see what a character is, press **Ctrl+I** (**⌘I** on a Mac).

To be warned each time you save a file, select **Check before saving** on the same page.

## To Show Spaces and Control Characters

On the **View** menu, select **Marks**, and select [**Spaces**](../../cmd/view/view_space), [**Tabs**](../../cmd/view/view_tab), or [**Control Characters**](../../cmd/view/view_control).

## To Find Characters That Cannot Be Saved

If a file uses an old encoding, it cannot contain all the Unicode characters. **F9** also finds the characters that the encoding of the document does not have. To keep them, [save the file in UTF-8](../file/file_encoding).

## See Also

- [To See the Code of a Character](../view/view_watch)
- [To Show Newline Characters](../customize/usage_crlf)
