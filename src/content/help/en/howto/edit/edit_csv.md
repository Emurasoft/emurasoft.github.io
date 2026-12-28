# To View and Edit CSV Files

In a CSV mode, EmEditor shows a CSV (comma-separated), TSV (tab-separated), or other delimiter-separated file as a table, so that you can select, edit, and sort cells, rows, and columns. The file is still a plain text file, and the cells that you do not edit stay as they are.

The CSV modes require EmEditor Professional.

![CSV file in the cell selection mode, with the selected cell shown in the Cell toolbar](../../images/howto_csv.webp)

## To Open a File as a Table

Open the file. EmEditor detects comma-separated files by default, and shows them as a table.

If the file does not appear as a table, or if the wrong separator is used, select the format on the [**CSV** menu](../../cmd/csv/index). To show the file as plain text again, select [**Normal Mode**](../../cmd/csv/mode_normal) on the same menu.

- To detect other formats automatically, such as tab-separated files, select them in the **CSV files to detect** list box on the [**File** page](../../dlg/properties/file/index) of configuration properties.
- To use a separator that is not on the menu, add a format on the [**CSV Formats** page](../../dlg/customize/csv/index) of the **Customize** dialog box.

## To Edit Cells

1. Make sure that [**Cell Selection Mode**](../../cmd/csv/csv_cell_mode) is selected on the **CSV** menu.
2. Click a cell.
3. To replace the text, start typing. To change only a part of the text, press **Enter** or **F2**, or double-click the cell.
4. Press **Enter** to finish, or **Esc** to cancel.

You can also edit the text of the selected cell in the [**Cell** toolbar](../../cmd/view/show_cell_bar), which appears above the document. This is easier for long text, and for text that contains commas or newlines, because the toolbar hides the quotation marks and adds them if they are needed.

To enter the same text in many cells, select the cells, type the text, and then press **Enter**.

| Key | What it does |
| --- | --- |
| **Enter** | Starts or finishes editing the cell. |
| **F2** | Starts editing the cell. |
| **Esc** | Cancels the changes in the cell. |
| **Tab**, **Shift+Tab** | Moves to the next or previous cell. |
| **Delete** | Clears the selected cells. |
| **Ctrl+Arrow** | Moves to the edge of the data. |
| **Ctrl+Shift+Arrow** | Extends the selection to the edge of the data. |

In EmEditor for Mac, **F2**, **Delete**, and the **Ctrl** keys in this table are not assigned by default.

## To Keep the Header Row in View

On the **CSV** menu, select **Headings (Freeze Panes)** \> [**Column Heading 1**](../../cmd/csv/heading_1). The first row stays at the top when you scroll, and commands such as **Sort** do not move it.

To keep the first column in view, select [**Row Heading 1**](../../cmd/csv/row_heading_1). To unfreeze them, select [**Column Heading 0**](../../cmd/csv/heading_reset) or [**Row Heading 0**](../../cmd/csv/row_heading_reset).

## To Sort Rows

1. If the first row contains the column names, select [**Column Heading 1**](../../cmd/csv/heading_1) as described above.
2. Place the cursor in the column to sort by.
3. Select a command on the [**Sort** menu](../../cmd/sort/index), such as **Sort A to Z** or **Sort Smallest to Largest**.

To sort by two or more columns, select [**Advanced Sort**](../../cmd/sort/sort_multi). To show only the rows that contain a string in a column, see [To Show Only the Lines You Need (Filter)](../search/search_filter).

## To Change Columns

These commands are on the **CSV** menu, in the **Columns** and **Advanced** submenus.

| To do this | Use this command |
| --- | --- |
| Move, copy, delete, or sort columns | [**Manage Columns**](../../cmd/csv/manage_columns) |
| Add an empty column | [**Insert Column Left**](../../cmd/csv/insert_column) or [**Insert Column Right**](../../cmd/csv/insert_column_right) |
| Hide columns without deleting them | [**Hide Columns**](../../cmd/csv/hide_column) |
| Merge columns, or split one column into several | [**Combine Columns**](../../cmd/csv/combine_columns) or [**Split Columns**](../../cmd/csv/split_column) |
| Copy some of the columns to a new document | [**Extract Columns**](../../cmd/csv/extract_columns) |
| Add the columns of another CSV document that has the same keys | [**Join**](../../cmd/csv/join_csv) |

If the text does not fit in the columns, select [**Adjust Separator Positions (Whole Document)**](../../cmd/csv/adjust_column). This changes only the display, not the file.

## To Convert to Another Format

1. On the **CSV** menu, select [**CSV Converter**](../../cmd/csv/csv_converter).
2. In the **Convert to** list, select the new format, such as **Tab-separated**.
3. Click **Convert Now**.

Unlike **Replace**, the CSV Converter changes only the separators, not the commas inside the cells.

## To Find and Repair Errors

If a file has errors, such as a missing quotation mark or rows with different numbers of columns, the [**Syntax Checker**](../../cmd/view/toggle_validation_bar) lists them. Double-click an error to jump to the line.

These commands on the **CSV** \> **Advanced** submenu repair the whole file at once:

- [**Make the Number of Columns the Same**](../../cmd/csv/make_columns_same) adds empty cells to the shorter rows.
- [**Remove Unnecessary Quotes**](../../cmd/csv/remove_unnecessary_quotes) removes the quotation marks that the cells do not need.
- [**Quote All Cells**](../../cmd/csv/add_quotes) encloses every cell in quotation marks.
- [**Remove Embedded Newlines**](../../cmd/csv/remove_embedded_nl) puts each row on one line.

## Tips

- The CSV modes and most of these commands also work with very large files in Fast View mode. For the commands that are not available, see [Limitations](../file/file_fast_view#fast-view-limitations).
- To change the behavior of the cell selection mode, use the [**CSV Options** page](../../dlg/customize/csv_options/index) of the **Customize** dialog box.

## See Also

- [**CSV** commands](../../cmd/csv/index)
- [To Show Only the Lines You Need (Filter)](../search/search_filter)
- [To Compare Two Documents](edit_compare)
- [To Join Two CSV Files](edit_csv_join)
- [To Make a Pivot Table](edit_csv_pivot)
- [To Split, Combine, or Rearrange CSV Columns](edit_csv_columns)
- [To Fill CSV Cells Automatically](edit_fill)
- [To Find Errors in CSV, JSON, and Other Files](edit_syntax_check)
- [To Move Data Between Excel and EmEditor](edit_excel)
- [To Work with Fixed-Width Files](edit_fixed_width)
