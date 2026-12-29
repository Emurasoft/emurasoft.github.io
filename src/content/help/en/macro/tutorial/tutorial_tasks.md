# Find the Right Method (Tutorial)

These tables show which method or property to use for common tasks.

## Text

| To do this | Use |
| --- | --- |
| Read or replace the selected text | [`document.selection.Text`](../selection/selection_text) |
| Read all the text | [`document.Text`](../document/text) |
| Read one line | [`document.GetLine`](../document/getline) |
| Count the lines | [`document.GetLines`](../document/getlines) |
| Insert text at the cursor | [`document.write`](../document/document_write) or [`document.writeln`](../document/document_writeln) |
| Read the position of the cursor | [`GetActivePointX`](../selection/selection_getactivepointx) and [`GetActivePointY`](../selection/selection_getactivepointy) |
| Move the cursor or select text | [`SetActivePoint`](../selection/selection_setactivepoint) |
| Find or replace text | [`Find`](../selection/selection_find) and [`Replace`](../selection/selection_replace) |
| Find or replace many words at once | [`BatchFind`](../selection/batch_find) and [`BatchReplace`](../selection/batch_replace) |
| Test a string with a regular expression | [`editor.regex`](../editor/regex) |
| Sort the lines, or delete duplicate lines | [`document.Sort`](../document/sort) and [`document.DeleteDuplicates`](../document/delete_duplicates) |
| Show only some of the lines | [`document.Filter`](../document/filter) or [`document.filters`](../document/filters) |
| Add line numbers or other numbers | [`document.Numbering`](../document/numbering) |

## CSV

| To do this | Use |
| --- | --- |
| Count the columns (0 if the document is not in a CSV mode) | [`document.GetColumns`](../document/getcolumns) |
| Read or change a cell | [`GetCell`](../document/getcell) and [`SetCell`](../document/setcell) |
| Read or change a column | [`GetColumn`](../document/getcolumn) and [`SetColumn`](../document/setcolumn) |
| Add, move, or delete a column | [`InsertColumn`](../document/insertcolumn), [`MoveColumn`](../document/movecolumn), and [`DeleteColumn`](../document/delete_column) |
| Join two CSV documents | [`editor.Join`](../editor/join) |
| Make a pivot table | [`document.PivotTable`](../document/pivot_table) |

## Documents and Files

| To do this | Use |
| --- | --- |
| Open a file or make a new document | [`editor.OpenFile`](../editor/editor_openfile) and [`editor.NewFile`](../editor/editor_newfile) |
| Save the document | [`document.Save`](../document/document_save) |
| Read the name or the path of the document | [`document.Name`](../document/document_name) and [`document.FullName`](../document/document_fullname) |
| Work with all open documents | [`editor.Documents`](../editor/editor_documents) |
| Compare two documents | [`editor.Compare`](../editor/compare) |
| Find or replace text in many files | [`editor.FindInFiles`](../editor/editor_findinfiles) and [`editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| Let the user select a file | [`editor.FileDialog`](../editor/filedialog) |

## Everything Else

| To do this | Use |
| --- | --- |
| Show a message or a question | [`alert`](../window/window_alert), [`confirm`](../window/window_confirm), and [`prompt`](../window/window_prompt) |
| Show a result on the status bar | [`status`](../window/window_status) |
| Show a menu | [`CreatePopupMenu`](../window/createpopupmenu) |
| Run any command of EmEditor | [`editor.ExecuteCommandByID`](../editor/editor_executecommandbyid) |
| Run another program | [`shell.Run`](../shell/run) |
| Read or change a setting | [`document.Config`](../document/config) |

## If You Do Not Find a Method

[Record a macro](tutorial_record) while you do the task by hand, and then look at the lines of the macro. If the task is a command, its page in the [command reference](../../cmd/index) has its ID. See [Run a Command of EmEditor (Tutorial)](tutorial_command).
