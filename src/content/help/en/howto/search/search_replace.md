# To Replace a String

1. On the **Search** menu, select [**Replace**](../../cmd/search/edit_replace), or press **Ctrl+H** (**⌥⌘F** on a Mac).
2. In the **Find** box, type the text to find.
3. In the **Replace with** box, type the new text. To delete the text that is found, leave this box empty.
4. Click **Replace All** to replace all the matches. To check each match, click **Find Next**, and then click **Replace** or click **Find Next** again to skip the match.

To undo the replacement, press **Ctrl+Z** (**⌘Z** on a Mac).

## To Replace Only in Part of a Document

Select the text, open the **Replace** dialog box, select the **In the selection only** check box, and click **Replace All**.

## To Replace in All the Open Documents

Select the **Search all documents in the group** check box, and click **Replace All**. To replace text in files that are not open, see [To Replace in Files](search_replace_files).

## To Reuse the Text That Is Found

Select **Regular expressions**, and put parentheses around each part to keep. In the **Replace with** box, `\1` is the first part, and `\2` is the second part.

For example, to change "Smith, John" to "John Smith":

| Box | Text |
| --- | --- |
| **Find** | `(\w+), (\w+)` |
| **Replace with** | `\2 \1` |

You can also change the case of the text or calculate with numbers. See [Replacement Expression Syntax](replacement_expression_syntax).

## To Replace Many Strings at Once

1. In the **Replace** dialog box, enter the text to find and the new text, and click **Add to Batch**. Repeat for each pair.
2. Click **Batch >>** to show the list.
3. Click **Batch Replace All** or **Bulk Replace All**. For the difference, see [Difference between Batch Replace All and Bulk Replace All](batch_vs_bulk).

## See Also

- [**Replace** dialog box](../../dlg/replace/index)
- [To Find a Text String](search_find)
- [Regular Expression Syntax](search_regexp_syntax)
- [To Find or Replace Several Words at Once](search_batch)
