# To Make a Pivot Table

A pivot table shows the totals of a CSV document. For example, you can make a table of the sales for each product and each month. {{pro}}

1. Open the file, and select a [CSV mode](edit_csv).
2. On the **CSV** menu, select **Advanced**, and select [**Pivot Table**](../../cmd/csv/pivot_table).
3. In the **Type** list, select what to calculate: **Count**, **Sum**, **Average**, **Max**, or **Min**.
4. In the **Rows** and **Columns** lists, select the columns whose values become the rows and the columns of the new table. In the example, these are the product and the month.
5. In the **Values** list, select the column to calculate, such as the amount.
6. To add totals, select **Total in columns** and **Total in rows**.
7. Click **OK**.

## To Turn Columns into Rows

If each month has a column of its own, but you need one row for each month, use [**Unpivot**](../../cmd/csv/unpivot) in the same menu.

## To Exchange Rows and Columns

Use [**Transpose**](../../cmd/csv/transpose) in the same menu.

## If the Commands Are Not Available

They are not available while some lines are hidden. Clear the [filter](../search/search_filter) first.

## See Also

- [**Pivot Table** dialog box](../../dlg/pivot_table/index)
- [To View and Edit CSV Files](edit_csv)
