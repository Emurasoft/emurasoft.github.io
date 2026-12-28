# To Work with Fixed-Width Files

In a fixed-width file, each field starts at the same column on every line, and spaces fill the rest. EmEditor can show the fields, and convert the file to CSV. {{pro}}

## To Show the Columns

1. Open the file. On the **CSV** menu, make sure that **Normal Mode** is selected.
2. On the **View** menu, select [**Ruler**](../../cmd/view/view_ruler).
3. Click ![Columns/Separators](../../images/columns_separators.webp) **Columns/Separators** on the toolbar, and select [**Automatically Add Separators**](../../cmd/csv/auto_add_separators).

EmEditor draws a line between the fields. The lines are only on the screen. They do not change the file.

- To move a line, drag it.
- To add or remove a line, place the cursor there, and select [**Add/Remove Separator**](../../cmd/csv/add_remove_separator) on the same button.

Use a [font](../view/view_font) in which all the letters have the same width, such as Consolas.

## To Convert the File to CSV

1. On the **CSV** menu, select [**CSV Converter**](../../cmd/csv/csv_converter).
2. In the **Convert to** list, select **Comma-separated**.
3. If you know the width of each field, you can type the widths in **Column widths**, such as `7,17,11,12`.
4. Click **Convert Now**.

EmEditor removes the spaces that filled the fields, and adds quotation marks where they are necessary.

## To Convert CSV to Fixed Width

1. Open the CSV file in a CSV mode, and select **CSV Converter** on the **CSV** menu.
2. In the **Convert to** list, select **Fixed-Width Columns**.
3. Type the widths in **Column widths**, and click **Convert Now**.

## To Edit Without Moving the Other Fields

- To type over the old text, press **Insert** to turn on the [overwrite mode](../customize/usage_overwrite). Press it again when you finish.
- To select one field on many lines, hold down **Alt** (**⌥** on a Mac), and drag. See [To Select a Portion of a Document](edit_select).

## If the File Has No Newlines

Some systems write all the records on one line. If each record has the same length:

1. On the **File** menu, select [**Advanced Open**](../../cmd/file/advanced_open).
2. Select **Insert newlines after every specified number of bytes**, and type the length of a record.
3. Click **Select Files to Open**, and select the file.

## See Also

- [To View and Edit CSV Files](edit_csv)
- [To Move Data Between Excel and EmEditor](edit_excel)
- [To Show Guide Lines](../view/view_guides)
- [To Change the Encoding of a File](../file/file_encoding)
