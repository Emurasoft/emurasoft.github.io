# To Join Two CSV Files

You can put the columns of two CSV files together by matching a key, such as a customer ID. {{pro}}

For example, one file has the orders with a customer ID, and the other file has the names and the addresses of the customers.

1. Open both files, and select a [CSV mode](edit_csv) for each.
2. On the **CSV** menu, select **Advanced**, and select [**Join**](../../cmd/csv/join_csv).
3. In **CSV document 1** and **CSV document 2**, select the two files.
4. In **Key1 column** and **Key2 column**, select the column that has the same values in both files.
5. In the list, select the columns that you want in the result.
6. Click **Join Now**.

EmEditor creates a new document. The two files do not change.

## To Keep the Rows That Do Not Match

By default, the result has only the rows with a key in both files. To keep the other rows too, select **Include all non-matching rows** under one of the documents, or both.

## If the Keys Are Not Exactly the Same

- Clear **Match case** to ignore the difference between uppercase and lowercase.
- Select **Fuzzy matching** to match keys that differ a little, such as names with a spelling mistake.

## See Also

- [**Join CSV** dialog box](../../dlg/join_csv/index)
- [To Split or Combine Files](../file/file_split_combine)
