# To Collapse and Expand Text

With outlining, you can hide the parts of a document that you do not need, such as the bodies of functions or the sections of a Markdown document.

1. On the **View** menu, select [**Outline Guide**](../../cmd/view/outline_guide).
2. To hide the lines of a part, click the **-** button at the left of its first line. To show them again, click the **+** button.

To collapse or expand the whole document, select **Outlining** on the **Edit** menu, and select [**Collapse All**](../../cmd/edit/outline_collapse_all) or [**Expand All**](../../cmd/edit/outline_expand_all).

## To See the Structure in a List

On the **View** menu, select [**Outline Bar**](../../cmd/view/outline_bar). Click a line in the list to go to this part of the document.

To go to the next or previous part from the keyboard, press **Alt+Down** or **Alt+Up** (**⌃⌥↓** or **⌃⌥↑** on a Mac).

## If the Parts Are Not Correct

EmEditor finds the parts from the braces, the spaces at the start of the lines, or strings that you specify. You can change this for each configuration.

1. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**Outline** page](../../dlg/properties/outline/index).
2. In the **Type** list, select how to find the parts. For example, select **Number of braces { }** for C or JavaScript, and **Number of spaces** for Python.
3. Click **OK**.

## See Also

- [To Edit Only a Part of a Document](edit_narrowing)
- [To Use Bookmarks](edit_bookmark)
- [To Find Matching Brackets and Tags](edit_bracket)
- [To Go to a Function in Source Code](../search/search_symbols)
