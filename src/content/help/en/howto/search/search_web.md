# To Search the Web for a Word

You can add a button that searches the web for the word at the cursor. The result opens in your web browser.

## To Add the Tool

1. On the **Tools** menu, select **External Tools**, and select [**Customize Tools**](../../cmd/tools/customize_tools).
2. Click **New**.
3. In **Title**, type a name, such as "Search the Web".
4. In **Command**, type one of these addresses:

| Site | **Command** |
| --- | --- |
| Google | `https://www.google.com/search?q=$(CurText)` |
| Bing | `https://www.bing.com/search?q=$(CurText)` |
| Wikipedia | `https://en.wikipedia.org/w/index.php?search=$(CurText)` |

5. Click **OK**.

`$(CurText)` is the selected text. If you did not select text, it is the word at the cursor.

## To Search

1. Click a word, or select some words.
2. On the **Tools** menu, select **External Tools**, and select the name of your tool.

To use a button instead, select **Toolbars** on the **View** menu, and select [**Tools**](../../cmd/view/show_tools_bar). You can also give the tool a [keyboard shortcut](../customize/usage_keyboard).

## To Search Inside EmEditor

1. On the **View** menu, select [**Web Browser**](../../cmd/view/view_web). {{pro}}
2. Type the words in the address bar, and press **Enter**.

To use another search site, change **Search** on the [**Web Browser** page](../../dlg/customize/web/index) of the **Customize** dialog box.

## See Also

- [To Use External Tools](../customize/tools_external)
- [To Open Links in a Document](../view/view_link)
- [To Use Chat with AI Plug-in](../plugin/plugin_chat_with_ai)
