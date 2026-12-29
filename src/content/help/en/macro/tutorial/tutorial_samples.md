# Macros That Come with EmEditor (Tutorial) {{win}}

EmEditor for Windows comes with some macros. They are in the `Macros` folder of the folder where EmEditor is installed. You can use them, and you can also read them to see how a real macro is made.

| Macro | What it does |
| --- | --- |
| `Sum.jsee` | Shows the sum of the numbers in the selection. Click **OK** to copy it. |
| `ValidateXml.jsee` | Checks whether the document is correct XML, and shows an error in the Output Bar. |
| `AutoCopy.jsee` | Turns [**Auto Copy**](../../cmd/edit/auto_copy) on or off. |
| `IPTip.jsee` | Shows the country of an IP address. It needs a database, which you download. The first lines of the macro have the address and the folder. |
| `WrapTags.jsee` | Puts the selected text in an HTML or XML tag, with the [**Snippets** plug-in](../../howto/plugin/plugin_snippets). |
| `SymbolList.jsee`, `GoToDefinition.jsee`, `ParameterInfo.jsee`, `PopBrowseContext.jsee` | Work with the functions of a project, with the [**Projects** plug-in](../../howto/plugin/plugin_projects). |
| `AI.jsee` | Asks OpenAI a question about the selected text. It needs an API key. The [**AI** commands](../../cmd/ai/index) of EmEditor are easier to use. |

## To Add One to My Macros

1. On the **Macros** menu, select [**Customize**](../../cmd/macros/customize_macro), and open the [**My Macros** page](../../dlg/macro_customize/my_macros/index).
2. Click **Add**, and select the macro.

## To Change One

Do not change the files in this folder, because an update of EmEditor replaces them. Copy the macro to a folder of your own, such as `My Macros` in your documents, and change the copy.

## See Also

- [Useful Short Macros (Tutorial)](tutorial_recipes)
- [Macros](../../howto/macro/index)
