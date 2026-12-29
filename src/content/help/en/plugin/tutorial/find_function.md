# Find the Right Function

This page lists the functions of the Plug-in Reference by task. {{win}}

## Text

| Task | Function |
| --- | --- |
| Insert text at the cursor | [`Editor_InsertW`](../macro/editor_insertw), [`Editor_InsertStringW`](../macro/editor_insertstringw) |
| Read the selected text | [`Editor_GetSelTextW`](../macro/editor_getseltextw) |
| Read the whole text | [`Editor_GetTextW`](../macro/editor_gettextw) |
| Read a line | [`Editor_GetLineW`](../macro/editor_getlinew) |
| Read the word at the cursor | [`Editor_GetWord`](../macro/editor_getword) |
| Count the lines | [`Editor_GetLines`](../macro/editor_getlines) |
| Change the case, or convert characters | [`Editor_Convert`](../macro/editor_convert) |
| Insert numbers | [`Editor_Numbering`](../macro/editor_numbering) |
| Sort lines | [`Editor_Sort`](../macro/editor_sort) |
| Delete or bookmark duplicate lines | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| Read or add texts in the Clipboard history | [`Editor_GetClip`](../macro/editor_getclip), [`Editor_InsertClip`](../macro/editor_insertclip) |

## Cursor and Selection

| Task | Function |
| --- | --- |
| Read or move the cursor | [`Editor_GetCaretPos`](../macro/editor_getcaretpos), [`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| Read the start and the end of the selection | [`Editor_GetSelStart`](../macro/editor_getselstart), [`Editor_GetSelEnd`](../macro/editor_getselend) |
| Select a part of the text | [`Editor_SetSelView`](../macro/editor_setselview), [`Editor_SetSelLength`](../macro/editor_setsellength) |
| Read several selections | [`Editor_GetMultiSel`](../macro/editor_getmultisel) |
| Scroll | [`Editor_SetScrollPosEx`](../macro/editor_setscrollposex) |
| Convert positions | [`Editor_LogicalToView`](../macro/editor_logicaltoview), [`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) |

## Search

| Task | Function |
| --- | --- |
| Find the next match | [`Editor_FindW`](../macro/editor_findw) |
| Replace, or count matches | [`Editor_FindReplace`](../macro/editor_findreplace) |
| Replace several strings at once | [`Editor_BatchFindReplace`](../macro/editor_batchfindreplace) |
| Search or replace in files | [`Editor_FindInFiles`](../macro/editor_findinfiles), [`Editor_ReplaceInFiles`](../macro/editor_replaceinfiles) |
| Test a string with a regular expression | [`Editor_MatchRegex`](../macro/editor_matchregex), [`Editor_FindRegex`](../macro/editor_findregex) |
| Show only some lines | [`Editor_Filter`](../macro/editor_filter) |

## CSV

| Task | Function |
| --- | --- |
| Read or write a cell | [`Editor_GetCell`](../macro/editor_getcell), [`Editor_SetCell`](../macro/editor_setcell) |
| Read or write a column | [`Editor_GetColumn`](../macro/editor_getcolumn), [`Editor_SetColumn`](../macro/editor_setcolumn) |
| Move, delete, or combine columns | [`Editor_EditColumn`](../macro/editor_editcolumn), [`Editor_RearrangeColumns`](../macro/editor_rearrangecolumns) |
| Split a column | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| Join two documents | [`Editor_Join`](../macro/editor_join) |
| Create a pivot table | [`Editor_PivotTable`](../macro/editor_pivottable), [`Editor_Unpivot`](../macro/editor_unpivot) |
| Change the CSV format | [`Editor_ConvertCsv`](../macro/editor_convertcsv) |

## Documents and Settings

| Task | Function |
| --- | --- |
| Open or save a file | [`Editor_LoadFileW`](../macro/editor_loadfilew), [`Editor_SaveFileW`](../macro/editor_savefilew) |
| Read the path, the encoding, and other information | [`Editor_Info`](../macro/editor_info), [`Editor_DocInfoEx`](../macro/editor_docinfoex) |
| Compare two documents | [`Editor_Compare`](../macro/editor_compare) |
| Read or change the configuration | [`Editor_GetConfigW`](../macro/editor_getconfigw), [`Editor_SetConfigW`](../macro/editor_setconfigw) |
| Read or change the properties of a configuration | [`CCustomizeInfo`](../structure/customize_info) |
| Save the settings of the plug-in | [`Editor_RegSetValue`](../macro/editor_regsetvalue), or the [framework](../framework/index) |
| Edit a text that is not a file | [`Editor_EditTemp`](../macro/editor_edittemp) |

## Windows and Messages

| Task | Function |
| --- | --- |
| Show a text on the status bar | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| Write to the Output bar | [`Editor_OutputString`](../macro/editor_outputstring) |
| Run a program, and show its output | [`Editor_OutputProcess`](../macro/editor_outputprocess) |
| Show a tooltip | [`Editor_ShowTip`](../macro/editor_showtip) |
| Open a bar | [`Editor_CustomBarOpen`](../macro/editor_custombaropen) |
| Open a toolbar | [`Editor_ToolbarOpen`](../macro/editor_toolbaropen) |
| Run a command, a macro, or another plug-in | [`Editor_ExecCommand`](../macro/editor_execcommand), [`Editor_RunMacro`](../macro/editor_runmacro), [`Editor_ExecPlugin`](../macro/editor_execplugin) |

## See Also

- [Inline Functions](../macro/index)
- [Messages](../message/index)
- [From a Macro to a Plug-in (Tutorial)](from_macro)
- [Working with Selections (Tutorial)](selections)
- [Sorting and Filtering a Table (Tutorial)](table)
