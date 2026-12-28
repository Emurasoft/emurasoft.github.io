# To Count How Often Words Appear

EmEditor can make a list of the most frequent words or lines of a document, such as the most frequent errors or IP addresses of a log file. {{pro}}

1. On the **Search** menu, select [**Extract Frequent Strings**](../../cmd/search/extract_frequent).
2. Select what to count, such as **Words**, **Whole lines**, **Cells**, **IPv4 addresses**, or **Mail addresses**.
3. In **Number of lines**, type how many strings to show.
4. Click **OK**.

A new document shows each string and how many times it appears.

To leave out common words such as "the", click **Add**, and type the word.

## To Count a Pattern

1. Open the [**Find** dialog box](../../dlg/find/index), select **Regular expressions**, and type the pattern, such as `Error \d+`.
2. Click the arrow next to **Extract**, and open the [**Extract Options** dialog box](../../dlg/extract_options/index).
3. Select **Count frequent strings**, and click **OK**.
4. Click **Extract**.

## To Count All the Words of a Document

Use the [Word Count plug-in](../plugin/plugin_wordcount).

## See Also

- [**Extract Frequent Strings** dialog box](../../dlg/extract_frequent/index)
- [To Find a Text String](search_find)
- [To Remove Duplicate Lines](../edit/edit_duplicates)
