# To Record or Run a Macro

If you repeat the same steps, record them once as a macro, and let EmEditor do them for you.

1. On the **Macros** menu, select [**Start/Stop Recording**](../../cmd/macros/quick_macro_record), or press **Ctrl+Shift+R** (**⌃⇧R** on a Mac).
2. Do the steps to record.
3. Select **Start/Stop Recording** again.
4. To run the macro, select [**Run**](../../cmd/macros/quick_macro_run) on the **Macros** menu, or press **Ctrl+Shift+P** (**⌃⇧P** on a Mac).

## To Run a Macro Many Times

1. On the **Macros** menu, select [**Run with Temporary Options**](../../cmd/macros/macro_run_options). {{pro}}
2. Select the **Set repeat count** check box, and type the number of times.
3. If the macro searches for text, select the **Stop if search fails** check box, so that the macro stops when the text is no longer found.
4. Click **Run**.

To run the macro on two or more files, select the **Run the macro against each open document** check box, and add the files.

## To Keep a Macro

The next recording replaces a recorded macro. To keep the macro, select [**Save As**](../../cmd/macros/macro_save) on the **Macros** menu. {{pro}}

To show the macro on the **Macros** menu, select **Customize** on this menu, open the [**My Macros** page](../../dlg/macro_customize/my_macros/index), and add the file. You can then assign a [keyboard shortcut](../customize/usage_keyboard) to it.

## Tips

- Use the keyboard to move the cursor while you record. For example, press **Home** to go to the start of the line, or **Ctrl+Right** to go to the next word. A mouse click records a fixed position, so the macro always goes to the same place.
- To repeat a macro for each line, finish the recording with the cursor at the same position of the next line.
- EmEditor cannot record everything. Clicks and selections with the mouse are recorded, but the movement of the pointer is not.
- To change a macro after you save it, select [**Edit**](../../cmd/macros/macro_edit) on the **Macros** menu.

## See Also

- [Macro Reference](../../macro/index)
- [**Macro Temporary Options** dialog box](../../dlg/macro_temp_options/index)
- [To Run a Macro File](macro_run)
- [To Write a Macro](macro_write)
