# To Change Wrapping Mode

Wrapping shows a long line on two or more rows of the window. It does not add newlines to the file.

On the **View** menu, select one of these commands:

| Command | Shortcut | Where the lines wrap |
| --- | --- | --- |
| [**No Wrap**](../../cmd/view/wrap_none) | **Ctrl+1** | The lines do not wrap. Scroll to see the rest of a long line. |
| [**Wrap by Characters**](../../cmd/view/wrap_by_char) | **Ctrl+2** | After a number of characters that you specify. |
| [**Wrap by Window**](../../cmd/view/wrap_by_window) | **Ctrl+3** | At the right edge of the window. |
| [**Wrap by Page**](../../cmd/view/wrap_by_paper) | **Ctrl+4** | At the right edge of the printed page. |

On a Mac, press **⌘** instead of **Ctrl**.

## To Use the Same Mode Each Time

1. On the **Tools** menu, select [**Properties for All Configurations**](../../cmd/tools/all_prop), and open the [**General** page](../../dlg/properties/general/index).
2. In the **Wrap by** list, select the mode.
3. If you select **Specified characters**, type the number of characters in the **Normal line margin** box.

## Tips

- With very large files, **No Wrap** is the fastest mode.
- To add newlines where the lines wrap, see [To Split or Join Lines](../edit/edit_cr).
- To indent the wrapped part of a line, see [To Indent Wrapped Lines](../customize/wrap_indent).

## See Also

- [To Keep Words from Wrapping](../customize/usage_face)
- [To Split or Join Lines](../edit/edit_cr)
