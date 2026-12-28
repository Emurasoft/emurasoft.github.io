# To Find Errors in CSV, JSON, and Other Files

EmEditor can check the syntax of a file, and show where the errors are. For example, it finds a missing quotation mark in a CSV file, or a missing comma in a JSON file. {{pro}}

On the **View** menu, select [**Syntax Checker**](../../cmd/view/toggle_validation_bar). The errors appear in a list. To go to an error, double-click it.

To check the document again after you change it, select [**All Commands**](../../cmd/tools/all_commands) on the **Tools** menu, and select **Edit** \> [**Syntax Check**](../../cmd/edit/csv_validate).

## If the File Is Not Checked

1. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**Syntax Check** page](../../dlg/properties/validation/index).
2. Select **Enable syntax check**.
3. In the **Document type** list, select the type of the file, such as **JSON**, and click **OK**.

A CSV file is checked only in a [CSV mode](edit_csv). EmEditor for Mac checks CSV, JSON, and XML files.

EmEditor shows a red wavy line under each error. To read the message, point to it.

## To Show the List Automatically

In the **Show list** list on the same page, select **Only when errors are detected**. The list then appears when you open a file that has errors.

## See Also

- [To View and Edit CSV Files](edit_csv)
- [To Format JSON and Other Source Code](edit_format)
- [To Use Code Completion and Other Help for Source Code](../customize/usage_language_server)
