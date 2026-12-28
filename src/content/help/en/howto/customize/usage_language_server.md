# To Use Code Completion and Other Help for Source Code {{win}}

A language server is a program that knows a programming language. With it, EmEditor can suggest names, show information about them, and go to the place where they are defined. {{pro}}

The servers for HTML, CSS, JSON, JavaScript, and Perl come with EmEditor.

1. Open a source file.
2. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**Language Server** page](../../dlg/properties/language_server/index).
3. Select **Enable Language Server Protocol**.
4. In the **Document Type** list, select the language.
5. Select **Show completion list** and **Show hover tooltip**, and click **OK**.

For HTML, CSS, JSON, JavaScript, and Perl files, these options are already selected.

For C/C++ and Python, first install the server. See the [**Language Server** page](../../dlg/properties/language_server/index).

## What You Can Do

- To see information about a name, point to it.
- To go to the place where a name is defined, right-click it, and select [**Go To Definition**](../../cmd/search/go_to_definition).
- To find a name in the document, press **Ctrl+Shift+S**, and type a part of it.
- To format the selected lines, select [**Format**](../../cmd/convert/format_selection) on the **Convert** menu. Not all the servers can do this.

## To Find Errors in the Source Code

1. In the same properties, open the [**Syntax Check** page](../../dlg/properties/validation/index).
2. Select **Enable syntax check**, and select the **Document type**.

EmEditor shows a red wavy line under each error. To see the errors in a list, select [**Syntax Checker**](../../cmd/view/toggle_validation_bar) on the **View** menu.

## If You Do Not Have a Language Server

The [Word Complete plug-in](../plugin/plugin_wordcomplete) suggests the words of the document and the keywords of the language.

## See Also

- [To Comment Out Lines](../edit/edit_comment)
- [To Highlight Specified Words](usage_hilite)
- [To Format JSON and Other Source Code](../edit/edit_format)
- [To Go to a Function in Source Code](../search/search_symbols)
- [To Find Errors in CSV, JSON, and Other Files](../edit/edit_syntax_check)
