# To Move Data Between Excel and EmEditor

You can copy cells from Excel to EmEditor, and from EmEditor to Excel. EmEditor cannot open an Excel workbook (`.xlsx`) itself. {{pro}}

## To Copy Cells from Excel

1. In Excel, select the cells, and copy them.
2. In EmEditor, create a new document, and select the tab-separated mode on the **CSV** menu.
3. Paste the cells.

If you need commas, change the format at the end:

1. On the **CSV** menu, select [**CSV Converter**](../../cmd/csv/csv_converter).
2. In the **Convert to** list, select **Comma-separated**, and click **Convert Now**.

You can also paste into a comma-separated document. Then no cell may contain a comma, because EmEditor splits such a cell into two.

## To Copy Cells to Excel

1. If the document is not tab-separated, change it with **CSV Converter**. Select **Tab-separated**.
2. Select the cells. To select a whole column, click its heading.
3. Copy them.
4. In Excel, select the first cell, and paste.

If a [filter](../search/search_filter) is on, only the lines that you see are copied. This helps when a file is too large for Excel.

## To Open an Excel File in EmEditor

In Excel, save the worksheet as **CSV UTF-8 (Comma delimited)**. Then open the CSV file in EmEditor.

## To Open a CSV File in Excel

If letters such as é or 日 are not correct in Excel, save the file with a signature:

1. In EmEditor, select **Save As** on the **File** menu.
2. In the **Encoding** list, select **UTF-8 with signature**, and save the file.

## If Excel Changes Your Data

Excel can remove the zeros at the beginning of a number, such as `00123`, and change text that looks like a date. To avoid this, set the format of the cells to **Text** in Excel before you paste. EmEditor does not change the values.

## See Also

- [To View and Edit CSV Files](edit_csv)
- [To Split, Combine, or Rearrange CSV Columns](edit_csv_columns)
- [To Work with Fixed-Width Files](edit_fixed_width)
