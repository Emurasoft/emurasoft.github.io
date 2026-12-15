# Advanced Filter dialog box

This dialog box appears when the **Advanced Filter** command or the **Advanced Filter** button is selected in the **Filter** toolbar.

## Find \| Columns \| Conditions list box

Shows the list of defined filters.

## Enable/Disable All checkbox

Enables or disables all items in the list.

## > button

Click this button to show the menu for the list. You can add a new condition or a linked file, open the selected linked file, and choose whether to use the editor font.

## Add button

Adds a new condition to the list. Click the ▼ button and select **Add a Linked File...** to add a file that contains multiple strings to find.

## Linked file checkbox

If this is checked, the string in the selected item is the path of a linked file that contains the strings to find.

## Delete button

Deletes the selected items from the list.

## Select All button

Selects all items in the list.

## Column drop-down list box

Changes the column for the items selected in the list.

## Begin text box

Specifies the one-based index of the character where the search begins.

## End text box

Specifies the one-based index of the character where the search ends. The specified ending character is exclusive. For instance, if you specify 1 in the Begin text box, and 2 in the End text box, only one character (2-1=1) will be searched.

## Count last checkbox

If this is checked, the search range is counted from the end of the line.

## All the rest checkbox

If this is checked, the search range is up to the end of the line.

## Match case checkbox

Matches cases when searching for a string.

## Match whole word checkbox

Searches words only. A word is defined as a string that begins and ends with any of these characters: A – Z, a – z, 0 – 9, or an underscore. Strings surrounded by full-width characters are considered words. When using regular expressions, this checkbox may not work correctly. When using regular expressions, please use word boundary expressions (\\<, \\>, and \\b) instead.

## Match whole string checkbox

This matches the whole item in the selected column, character positions, or the whole line. It is recommended to set this option whenever possible to optimize the filter for speed. When multiple filter conditions are defined with the Logical Disjunction, set this option for all conditions to increase the filter speed extremely faster.

## Negative checkbox

This negates the match condition. Therefore, the lines matched to the specified string will be hidden from the document when displayed. This option does not affect the **Bookmarked lines only**, **Unbookmarked lines only**, or **Match newline characters** options.

## Bookmarked lines only checkbox

Matches bookmarked lines only.

## Unbookmarked lines only checkbox

Matches unbookmarked lines only.

## (None) radio button

Specifies that the string should match literally.

## **Regular expressions** radio button

Enables [regular expressions](../../howto/search/search_regexp).

## **Escape sequence** radio button

Enables escape sequences. You can use the following characters as escape sequences.

|     |     |
| --- | --- |
| **\\a** | Warning (Bell) |
| **\\b** | Backspace |
| **\\f** | Form feed |
| **\\n** | Newline character |
| **\\t** | Horizontal tab |
| **\\v** | Vertical tab |
| **\\\\** | Backslash |
| **\\oooooo** | Unicode character in octal notation |
| **\\xhhhh** | Unicode character in hexadecimal notation |

A null character (\\0) may not be used. \\n must be used instead of \\r.

## **Number range** radio button

Enables [number range expressions](../../howto/search/number_range_syntax).

## **Fuzzy matching** checkbox

Enables [fuzzy matching options](../fuzzy_options/index). If **Fuzzy matching** is already selected, clicking the **...** button on the right will open the [**Fuzzy Matching Options**](../fuzzy_options/index) dialog box.

## Match newline characters checkbox

Matches specified newline characters. This option should be combined with **CR only**, **LF only**, **CR+LF**, and/or **Other** check boxes.

## CR only checkbox

Matches lines of which the newline character is CR only. This option should be combined with the **Match Newline Characters** option.

## LF only checkbox

Matches lines of which the newline character is LF only. This option should be combined with the **Match Newline Characters** option.

## CR+LF checkbox

Matches lines of which the newline character is CR and LF. This option should be combined with the **Match Newline Characters** option.

## Other checkbox

Matches lines without a newline character. These lines includes the last line of the file and very long lines that continue to the next line without a newline character. This option should be combined with the **Match Newline Characters** option.

## Begin filter checkbox

Specifies a begin filter. If both an item with the begin filter and another item with the end filter exist, EmEditor shows only the lines between the line that matches the begin filter and the line that matches the end filter.

## End filter checkbox

Specifies an end filter.

## Logical disjunction (OR) with the previous condition checkbox

Specifies a logical disjunction (logical OR) to the previous condition. If this is not checked, a logical conjunction (logical AND) is specified.

**Note**

The conditions are combined in order from the top, each with the result of the conditions before it. For example, `*A*` AND `*B*` OR `*C*` means (`*A*` AND `*B*`) OR `*C*`, so a line that matches `*C*` is displayed even if it does not match `*A*`. In versions earlier than v26.3.1, a line that did not match `*A*` was not displayed even if it matched `*C*`, except in Fast View mode.

## Close when finished checkbox

Closes the dialog box when EmEditor finishes filtering.

## Filter button

Applies the specified conditions.

## Bookmark button

Bookmark lines that satisfy the specified conditions.

## Abort button

Aborts the current filters.

## Import button

Imports a previously exported TSV file containing the filter conditions.

## Export button

Exports defined filter conditions into a file. The file format can be a TSV, JavaScript or VBScript macro format.
