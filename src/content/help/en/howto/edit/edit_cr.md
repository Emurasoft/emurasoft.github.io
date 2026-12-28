# To Split or Join Lines

You can change the lines on the screen into real lines, or put the lines of a paragraph together.

1. Select the lines.
2. On the **Convert** menu, select one of these commands.

| Command | What it does |
| --- | --- |
| [**Insert Newline Characters**](../../cmd/convert/insert_cr_wrap) | Adds a newline character at each point where a line wraps. |
| [**Split Lines**](../../cmd/convert/split_lines) | Does the same, and removes the spaces at the ends of the new lines. |
| [**Remove Newline Characters**](../../cmd/convert/delete_cr_wrap) | Joins the lines of each paragraph. |
| [**Join Lines**](../../cmd/convert/join_lines) | Joins the lines of each paragraph with a space between them. |

The first two commands are available only when [the lines are wrapped](../view/view_wrap). For example, to split the lines at 72 characters, first wrap the lines at 72 characters.

The last two commands keep empty lines, so the paragraphs stay apart.

## See Also

- [To Change Wrapping Mode](../view/view_wrap)
- [To Specify Newline Characters](../search/search_nl)
- [To Move, Copy, or Delete Lines](edit_lines)
- [To Remove Extra Spaces and Empty Lines](edit_spaces)
