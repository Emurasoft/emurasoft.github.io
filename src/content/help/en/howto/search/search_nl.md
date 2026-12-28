# To Specify Newline Characters

To find or insert a newline character, select **Regular expressions** or **Escape sequence**, and type `\n`.

| To do this | **Find** | **Replace with** |
| --- | --- | --- |
| Join the lines | `\n` | |
| Remove the newline after a comma | `,\n` | `,` |
| Start a new line after each comma | `,` | `,\n` |

To remove empty lines, you can also select **Remove Empty Lines** in **Advanced** on the **Edit** menu.

## To Tell CR+LF, LF, and CR Apart

In the **Find** and **Replace** dialog boxes, `\n` matches any newline character. To match only one type, click **Advanced**, and select [**Treat CR and LF separately**](../../dlg/advanced/index). Then use these:

| Newline character | Type this |
| --- | --- |
| CR+LF (Windows) | `\r\n` |
| LF (Linux and macOS) | `\n` |
| CR | `\r` |

In [**Find in Files**](search_grep) and [**Replace in Files**](search_replace_files), **Regular expressions** always treats CR and LF separately. For files that use CR+LF, type `\r\n`.

## To Match Text Across Lines

If a regular expression must match text that goes over many lines, click **Advanced**, and type the largest number of these lines in **Additional lines to search for regular expressions**. To let a period (`.`) match newline characters too, select **Regular expression “.” can match newline characters**.

## To Change All the Newline Characters of a File

You do not need to replace them. Save the file with another type. See [To Change the Encoding of a File](../file/file_encoding).

## See Also

- [Regular Expression Syntax](search_regexp_syntax)
- [To Split or Join Lines](../edit/edit_cr)
