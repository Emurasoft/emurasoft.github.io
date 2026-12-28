# To Remove Extra Spaces and Empty Lines

Text from a web page or a report often has spaces or empty lines that you do not need.

1. Select the text. To clean the whole document, press **Ctrl+A** (**⌘A** on a Mac).
2. Select one of these commands.

| To remove | Select this command |
| --- | --- |
| Spaces at the beginning of each line | [**Remove Leading Spaces**](../../cmd/convert/sel_trim_left) on the **Convert** menu |
| Spaces at the end of each line | [**Remove Trailing Spaces**](../../cmd/convert/sel_trim_right) on the **Convert** menu |
| Empty lines | [**Remove Empty Lines**](../../cmd/convert/remove_empty_lines) in **Advanced** on the **Edit** menu |

The first two commands also remove tabs and full-width spaces.

**Remove Empty Lines** does not remove a line that contains only spaces. Use **Remove Trailing Spaces** first.

## To Change Several Spaces to One Space

1. On the **Search** menu, select [**Replace**](../../cmd/search/edit_replace).
2. Select **Regular expressions**.
3. In **Find**, type a space and `+`.
4. In **Replace with**, type one space.
5. Click **Replace All**.

## See Also

- [To Split or Join Lines](edit_cr)
- [To Change the Indentation](edit_tab)
- [To Find Invisible Characters](../search/search_invisible)
