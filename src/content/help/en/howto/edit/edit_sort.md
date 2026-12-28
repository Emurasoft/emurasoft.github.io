# To Sort Lines or CSV Rows

EmEditor can sort the lines of a text file or the rows of a CSV file by text, number, date, length, and more.

Sorting requires EmEditor Professional.

![The Sort menu open over a CSV file](../../images/howto_sort.webp)

## To sort the lines of a document

On the [**Sort** menu](../../cmd/sort/index), select a command. EmEditor sorts the whole document. If you select two or more lines first, it sorts only those lines.

| To sort by | Use |
| --- | --- |
| Alphabetical order | [**Sort A to Z**](../../cmd/sort/sort_text_a) or [**Sort Z to A**](../../cmd/sort/sort_text_d) |
| Number, so that 2 comes before 10 | [**Sort Smallest to Largest**](../../cmd/sort/sort_num_a) or [**Sort Largest to Smallest**](../../cmd/sort/sort_num_d) |
| Date and time | [**Sort Date and Time Oldest to Newest**](../../cmd/sort/sort_date_a) or [**Sort Date and Time Newest to Oldest**](../../cmd/sort/sort_date_d) |
| Length of the line | [**Sort Shortest to Longest**](../../cmd/sort/sort_length_a) or [**Sort Longest to Shortest**](../../cmd/sort/sort_length_d) |
| How often a value appears | [**Sort by Occurrence Ascending**](../../cmd/sort/sort_occurrence_a) or [**Sort by Occurrence Descending**](../../cmd/sort/sort_occurrence_d) |
| Likeness to the current line, to find different spellings | [**Sort by Similarity**](../../cmd/sort/sort_similarity) |
| IPv4 address | [**Sort IPv4 Addresses Ascending**](../../cmd/sort/sort_ipv4_a) or [**Sort IPv4 Addresses Descending**](../../cmd/sort/sort_ipv4_d) |
| The opposite of the current order | [**Sort Reverse**](../../cmd/sort/sort_reverse) |
| Random order | [**Sort Randomly**](../../cmd/sort/sort_random) |

To restore the previous order, press **Ctrl+Z** (**⌘Z** on the Mac).

## To sort a CSV file by a column

1. Open the file in a [CSV mode](../edit/edit_csv).
2. If the first row contains the column names, select **Headings (Freeze Panes)** \> [**Column Heading 1**](../../cmd/csv/heading_1) on the **CSV** menu, so that this row stays at the top.
3. Place the cursor in the column to sort by.
4. Select a command on the **Sort** menu.

Each row stays whole, even if a cell contains commas or newlines.

## To sort by two or more columns

1. On the **Sort** menu, select [**Advanced Sort**](../../cmd/sort/sort_multi).
2. Click **Add**, and select a column and how to sort it. Repeat this for each column, the most important one first.
3. Click **Sort Now**.

For example, sort by date first, and then by name for the rows with the same date. For all the options, see the [**Advanced Sort** dialog box](../../dlg/sort_multi/index).

## If the order is not what you expect

Select **Sort Options** on the **Sort** menu to open the [**Sort** page](../../dlg/customize/sort/index) of the **Customize** dialog box.

- If "file10" comes before "file2", select **Treat digits as numbers**.
- If uppercase and lowercase letters are sorted separately, select **Ignore case**.
- If numbers such as "1,234" are not sorted as numbers, select **Allow digit grouping**.
- If dates are not recognized, clear **Use default date formats**, and specify the format of your dates.

## See Also

- [**Sort** commands](../../cmd/sort/index)
- [To Remove Duplicate Lines](edit_duplicates)
- [To View and Edit CSV Files](edit_csv)
- [To Move, Copy, or Delete Lines](edit_lines)
