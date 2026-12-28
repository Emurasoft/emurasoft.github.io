# To Fill CSV Cells Automatically

EmEditor can continue a series of numbers, repeat a value, or complete a column from an example. {{pro}}

## To Continue a Series with the Mouse

1. Open the file in a [CSV mode](edit_csv), and make sure that [**Cell Selection Mode**](../../cmd/csv/csv_cell_mode) is selected on the **CSV** menu.
2. Type the first two values in two cells, and select both cells.
3. Drag the small square at the lower-right corner of the selection over the cells to fill.

| First two cells | Next cells |
| --- | --- |
| `1`, `2` | `3`, `4`, `5` |
| `10`, `8` | `6`, `4`, `2` |
| `INV001`, `INV002` | `INV003`, `INV004`, `INV005` |
| `Open`, `Open` | `Open`, `Open`, `Open` |

To fill to the end of the column, double-click the small square instead of dragging it.

EmEditor does not know dates. After `2026-07-31`, it writes `2026-07-32`.

## To Specify the Number of Cells

1. Select the first cell.
2. On the **Insert** menu, select [**AutoFill/AutoRepeat**](../../cmd/insert/auto_fill).
3. Select the direction, and select **Series**.
4. Type the increment and the number of cells, and click **OK**.

## To Complete a Column from an Example (Flash Fill)

Use Flash Fill to split or join the text of other columns. In this example, the first name is in the first column, and the last name is in the second column.

1. In the first row of the empty column, type the result that you want, such as `Mary Smith`.
2. Select this cell.
3. On the **CSV** menu, select **Advanced** \> [**Flash Fill**](../../cmd/csv/flash_fill).

EmEditor finds the pattern, and fills the empty cells below. If nothing happens, EmEditor did not find a pattern. In this case, use [**Split Columns**](../../cmd/csv/split_column) or [**Combine Columns**](../../cmd/csv/combine_columns).

AutoFill and Flash Fill are not available in [Fast View mode](../file/file_fast_view).

## See Also

- [**AutoFill/AutoRepeat** dialog box](../../dlg/auto_fill/index)
- [To View and Edit CSV Files](edit_csv)
- [To Split, Combine, or Rearrange CSV Columns](edit_csv_columns)
- [To Insert Numbers](edit_numbering)
