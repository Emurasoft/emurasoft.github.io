# To Copy All the Matches to a New Document

You can collect all the email addresses, numbers, or other matches of a document in a new document.

1. On the **Search** menu, select [**Find**](../../cmd/search/edit_find).
2. In **Find**, type the text or a [regular expression](search_regexp). For a regular expression, select **Regular expressions**.
3. Click the arrow of the **Extract** button, and select **Extract Options**.
4. In **Extract options**, select what you want to copy, and click **OK**.
5. Click **Extract**.

| To copy | Select |
| --- | --- |
| Only the text that matches | **Display matched strings only** |
| The whole lines | **Display matched lines only** |
| The lines with the file name and the line numbers | **Display file names, lines, and matched lines** |

## Examples

Select **Regular expressions**, and type one of these in **Find**.

| To find | Regular expression |
| --- | --- |
| Email addresses | `[\w.+-]+@[\w-]+(\.[\w-]+)+` |
| Web addresses | `https?://[^\s"<>]+` |
| IPv4 addresses | `\b\d{1,3}(\.\d{1,3}){3}\b` |
| Dates such as 2026-12-31 | `\b\d{4}-\d{2}-\d{2}\b` |

After this, you can [remove the duplicates](../edit/edit_duplicates) from the new document.

## To Copy the Lines Around Each Match

In the same options, specify **Number of additional lines above matched lines** and **Number of additional lines below matched lines**.

## See Also

- [**Extract Options** dialog box](../../dlg/extract_options/index)
- [To Count How Often Words Appear](search_extract_frequent)
- [To Show Only the Lines You Need (Filter)](search_filter)
- [To Find a String in Files](search_grep)
