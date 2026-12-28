# To Format JSON and Other Source Code {{win}}

EmEditor can add newlines and indents to source code, so that it is easy to read. For example, it changes `{"a":1,"b":[1,2]}` to this: {{pro}}

```json
{
	"a": 1,
	"b": [
		1,
		2
	]
}
```

1. Open the file. For text that you pasted into a new document, first select the [configuration](../customize/config_select), such as **JSON**.
2. Press **Ctrl+K** and then **D**.

To format only a part of the document, select it, and select [**Format**](../../cmd/convert/format_selection) on the **Convert** menu, or press **Ctrl+K** and then **F**.

You can format JSON, HTML, CSS, and JavaScript. For other languages, it depends on the language server.

## If Nothing Happens

- The language server needs a few seconds to start after you open the file.
- Check that **Enable Language Server Protocol** is selected. See [To Use Code Completion and Other Help for Source Code](../customize/usage_language_server).
- If the source code has errors, correct them first.

## See Also

- [**Format Document** command](../../cmd/convert/format_document)
- [To Change the Indentation](edit_tab)
- [To Find Matching Brackets and Tags](edit_bracket)
- [To Find Errors in CSV, JSON, and Other Files](edit_syntax_check)
