# To Read a Log File

EmEditor opens log files of any size, shows new lines when they arrive, and helps you find the errors.

## To See the Newest Lines

1. Open the log file.
2. Press **Ctrl+End** (**⌘↓** on a Mac) to go to the end.

To show new lines automatically, or to open a file at its end from the command line, see [To Watch a File That Another Program Changes](file_follow).

To avoid changing the file by mistake, select [**Read-Only**](../../cmd/edit/read_only) on the **Edit** menu.

## To See Only the Errors

Type a word, such as `ERROR`, in the **Filter** toolbar. {{pro}} EmEditor hides the other lines.

- To see what happened before an error, select a number of lines at the right end of the toolbar.
- To look for two words at once, use a regular expression, such as `ERROR|WARN`.
- To save the errors in another file, click **Extract All** on the toolbar.

See [To Show Only the Lines You Need (Filter)](../search/search_filter).

## To See the Lines of a Certain Time

Use a number range in the filter. For example, this shows the lines from 13:00 to 13:59:

```text
[13:00:00 , 13:59:59 "HH:mm:ss"]
```

See [To Find Numbers or Dates in a Range](../search/search_number).

## To Highlight Words

Select a word, right-click it, and select [**Add to/Remove from Markers**](../../cmd/edit/add_remove_markers). The word gets a color everywhere in the file. See [To Highlight Words with Markers](../edit/edit_marker).

## To Count the Errors

To make a list of the most frequent lines, words, or IP addresses, see [To Count How Often Words Appear](../search/search_extract_frequent).

## To Search All the Log Files in a Folder

See [To Find a String in Files](../search/search_grep).

## To Send Only a Part of a Large Log

Copy the lines you need to a new document, or split the file. See [To Split or Combine Files](file_split_combine).

Before you send a log to another person, remove personal data from it.

## See Also

- [To Open and Edit Very Large Files in Fast View Mode](file_fast_view)
- [To Highlight Specified Words](../customize/usage_hilite)
