# To Find a Text String

1. On the **Search** menu, select [**Find**](../../cmd/search/edit_find), or press **Ctrl+F** (**⌘F** on a Mac).
2. In the **Find** box, type the text to find.
3. Click **Find Next** or **Find Previous**.

You can close the dialog box and continue with the keyboard. Press **F3** to find the next match, or **Shift+F3** to find the previous match (**⌘G** and **⇧⌘G** on a Mac).

To find the word at the cursor without opening the dialog box, press **Ctrl+F3** (**⌥⌘G** on a Mac).

## To See All the Matches

| To do this | Use this in the **Find** dialog box |
| --- | --- |
| Show the number of matches in the status bar | Select the **Count matches** check box, and click **Find Next**. |
| Select all the matches, to edit or copy them together | Click **Select All**. |
| Set a bookmark on each line that has a match | Click **Bookmark**. |
| Copy the lines that have a match to a new document | Click **Extract**. |

To hide the lines that do not match, use the [filter](search_filter).

## To Change What Is Found

- **Match case** distinguishes uppercase and lowercase letters.
- **Match whole word** skips matches inside longer words. For example, "art" no longer matches "start".
- **Regular expressions** searches for a [pattern](search_regexp) instead of the exact text.
- **Escape sequence** lets you search for a tab (`\t`) or a newline (`\n`).
- **Number range** searches for a [range of numbers, dates, or times](number_range_syntax).
- **Fuzzy matching** also finds text that is slightly different, such as a misspelled name.

## If the Text Is Not Found

- Clear the **In the selection only** check box, unless you want to search only the selected text.
- Select the **Wrap around** check box to continue from the other end of the document.
- Select **(None)** if the text contains symbols such as `(` or `*`. They have a special meaning in regular expressions.
- Clear the **Match case** and **Match whole word** check boxes.

## See Also

- [**Find** dialog box](../../dlg/find/index)
- [To Replace a String](search_replace)
- [To Find a String in Files](search_grep)
- [To Remove the Highlight from Found Strings](search_erase)
- [To Count How Often Words Appear](search_extract_frequent)
- [To Find Invisible Characters](search_invisible)
- [To Find or Replace Several Words at Once](search_batch)
- [To Copy All the Matches to a New Document](search_extract)
- [To Find Text with Different Spellings](search_fuzzy)
- [To Find Numbers or Dates in a Range](search_number)
- [To Search the Web for a Word](search_web)
