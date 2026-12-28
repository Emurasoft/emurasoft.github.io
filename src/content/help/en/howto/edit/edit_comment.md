# To Comment Out Lines

You can turn lines of source code into comments, so that the program ignores them.

1. Select the lines. To comment out only the current line, you do not need to select anything.
2. On the **Convert** menu, select [**Comment**](../../cmd/convert/edit_comment).

To remove the comment marks, select [**Uncomment**](../../cmd/convert/edit_uncomment).

On Windows, you can also press **Ctrl+K** and then **C** to add the marks, or **Ctrl+K** and then **U** to remove them.

If you select only a part of a line, EmEditor puts the marks around this part, when the language allows it.

## If the Commands Are Not Available

EmEditor uses the comment marks of the configuration, such as `//` or `#`.

- Check that the correct [configuration](../customize/config_select) is selected.
- To set the marks yourself, open the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of the properties, and specify **Line comment**, or **Begin** and **End**.

## See Also

- [To Change the Indentation](edit_tab)
- [To Use Code Completion and Other Help for Source Code](../customize/usage_language_server)
- [To Find Matching Brackets and Tags](edit_bracket)
