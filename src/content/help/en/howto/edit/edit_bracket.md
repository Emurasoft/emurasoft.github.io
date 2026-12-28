# To Find Matching Brackets and Tags

In source code, each opening bracket needs a closing bracket. EmEditor can show you the pair, and move the cursor from one to the other.

## To Move to the Other Bracket or Tag

1. Move the cursor to a bracket.
2. On the **Search** menu, select [**Find Matching Parenthesis/Bracket**](../../cmd/edit/next_paren), or press **Ctrl+]** (**⌃]** on a Mac).

If the cursor is not on a bracket, it moves to a bracket around the cursor.

In HTML or XML, move the cursor to a tag, and select [**Find Matching Tag**](../../cmd/edit/next_tag) on the **Search** menu, or press **Ctrl+.** (**⌃.** on a Mac).

To select the text up to the other bracket, press **Ctrl+Shift+]** (**⌃⇧]** on a Mac).

## To Highlight the Matching Brackets and Tags

1. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**Highlight (2)** page](../../dlg/properties/highlight2/index). {{pro}}
2. Select **Highlight matching brackets** or **Highlight matching tag**, and click **OK**.

When the cursor is on a bracket or a tag, EmEditor shows the pair in another color.

## To Add the Closing Bracket Automatically

On the same page, select **Auto-complete brackets/quotation marks**. When you type an opening bracket, EmEditor adds the closing bracket after the cursor.

## See Also

- [To Collapse and Expand Text](edit_outline)
- [To Format JSON and Other Source Code](edit_format)
- [To Show Guide Lines](../view/view_guides)
- [To Go to a Function in Source Code](../search/search_symbols)
