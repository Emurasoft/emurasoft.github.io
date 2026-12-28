# To Show Only the Lines You Need (Filter)

Type a string in the **Filter** toolbar, and EmEditor shows only the lines that contain it. The other lines are hidden, not deleted.

The filter requires EmEditor Professional.

![CSV file filtered to show only the rows with Germany in the Country column](../../images/howto_filter.webp)

## To Filter a Document

1. On the **Search** menu, select [**Filter**](../../cmd/search/focus_filter_bar), or press **Ctrl+Shift+D** (**⇧⌘D** on a Mac).
2. Type a string in the **Filter** box. The result changes as you type. In Fast View mode, press **Enter** to start the filter.
3. In a CSV mode, you can select a column in the list next to the box, to search only that column.

To return to the document, press **Esc**. The filter stays on.

To show all the lines again, click ![Abort](../../images/abort.webp) [**Abort**](../../cmd/search/filterbar_abort) on the **Filter** toolbar.

## To Filter by a Word in the Document

Select a word, right-click it, and select one of these commands:

- [**Filter**](../../cmd/edit/filter_word) shows only the lines that contain the word.
- [**Filter Out**](../../cmd/edit/filter_out_word) hides the lines that contain the word.
- [**Filter in Column**](../../cmd/edit/filter_column) and [**Filter Out in Column**](../../cmd/edit/filter_out_column) do the same in the current column of a CSV document.

To add a condition to the current filter, hold down the **Shift** key while you select the command.

## To Change How Lines Are Matched

Use these buttons on the **Filter** toolbar:

| Button | What it does |
| --- | --- |
| ![Use Regular Expressions](../../images/find_reg_exp.webp) [**Use Regular Expressions**](../../cmd/search/filterbar_reg_exp) | Searches for a [regular expression](search_regexp). |
| ![Use Number Range](../../images/use_number_range.webp) [**Use Number Range**](../../cmd/search/filterbar_number_range) | Searches for a [range of numbers, dates, or times](number_range_syntax). For example, `[1000,]` matches 1,000 or more. |
| ![Fuzzy Matching](../../images/fuzzy.webp) [**Fuzzy Matching**](../../cmd/search/filterbar_fuzzy) | Also matches strings that are slightly different. |
| ![Match Case](../../images/find_case.webp) [**Match Case**](../../cmd/search/filterbar_case) | Distinguishes uppercase and lowercase letters. |
| ![Match Whole String](../../images/filterbar_whole_string.webp) [**Match Whole String**](../../cmd/search/filterbar_whole_string) | Matches only if the whole line, or the whole cell of the selected column, is the string. |
| ![Negative](../../images/filterbar_negative.webp) [**Negative**](../../cmd/search/filterbar_negative) | Hides the lines that match, instead of showing them. |
| ![Bookmarked Lines Only](../../images/bookmarked_lines_only.webp) [**Bookmarked Lines Only**](../../cmd/search/filterbar_bookmarked_only) | Shows only the lines that have a bookmark. |

## To Show the Lines Around Each Match

At the right end of the **Filter** toolbar, select the number of additional lines to show above and below each matched line. This is useful for log files, where the lines before an error often explain it.

## To Combine Several Conditions

1. Click ![Advanced Filter](../../images/filterbar_advanced.webp) [**Advanced Filter**](../../cmd/search/filterbar_advanced) on the **Filter** toolbar.
2. Click **Add**, enter a string, and select its column and options. Repeat this for each condition.
3. To show the lines that match either this condition or the ones before it, select **Logical disjunction (OR) with the previous condition**. Otherwise, a line must match both.
4. Click **Filter**.

The conditions are combined in order from the top. For all the options, see the [**Advanced Filter** dialog box](../../dlg/advanced_filter/index).

For example, these conditions show the orders from Japan or Germany that are 1,000 or more:

| Find | Column | Options |
| --- | --- | --- |
| `Japan` | Country | |
| `Germany` | Country | **Logical disjunction (OR)** |
| `[1000,]` | Total | **Number range** |

To filter by a long list of strings, save the strings in a text file, one on each line, and drag the file from File Explorer to the list in the dialog box.

## To Use the Filtered Lines

- To copy the filtered lines to a new document, click ![Extract All](../../images/extract_all.webp) **Extract All** on the **Filter** toolbar, and select [**Extract All Lines**](../../cmd/search/filterbar_extract). To copy only the matched strings, select [**Extract Matched Strings**](../../cmd/search/filterbar_extract_matches).
- To bookmark the filtered lines, click ![Bookmark All](../../images/bookmark_all.webp) [**Bookmark All**](../../cmd/search/filterbar_bookmark). The bookmarks stay after you remove the filter.
- To change only the filtered lines, use [**Replace All**](search_replace), or edit them. Changes that add, delete, or join lines are blocked by default, so that you do not change the hidden lines by mistake. To allow them, turn off ![Block Multiline Changes](../../images/blockmultilinechanges.webp) [**Block Multiline Changes**](../../cmd/search/filterbar_limit).

## Tips

- In Fast View mode, you can filter very large files, but you cannot edit a document while a filter is applied.
- To show or hide the **Filter** toolbar, select **View** \> **Toolbars** \> [**Filter**](../../cmd/view/show_filter_bar).

## See Also

- [**Search** commands](../../cmd/search/index)
- [To Find a String](search_find)
- [To View and Edit CSV Files](../edit/edit_csv)
- [To Copy All the Matches to a New Document](search_extract)
- [To Find Numbers or Dates in a Range](search_number)
