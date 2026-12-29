# Inline Functions

These functions are defined in `plugin.h`. The pages of most functions have an example. [Find the Right Function](../tutorial/find_function) lists the functions by task.

| Inline Function | Description |
| --- | --- |
| [Editor\_ActivateTemp](editor_activatetemp) | Activates temporary text. |
| [Editor\_AddRef](editor_addref) | Increments the reference number of the plug-in. |
| [Editor\_AutoFill](editor_autofill) | Performs the AutoFill or Flash Fill action on the CSV document. |
| [Editor\_BatchFindInFiles](editor_batchfindinfiles) | Searches for multiple strings from multiple files in the specified path. |
| [Editor\_BatchFindReplace](editor_batchfindreplace) | Searches or replaces multiple strings. |
| [Editor\_BatchReplaceInFiles](editor_batchreplaceinfiles) | Replaces multiple strings in multiple files in the specified location. |
| [Editor\_CloseTemp](editor_closetemp) | Closes the temporary text. |
| [Editor\_Compare](editor_compare) | Compares two files. |
| [Editor\_Convert](editor_convert) | Converts characters. |
| [Editor\_ConvertCsv](editor_convertcsv) | Converts the CSV format of the current document. |
| [Editor\_CustomBarOpen](editor_custombaropen) | Opens a custom bar. |
| [Editor\_CustomBarClose](editor_custombarclose) | Closes a custom bar. |
| [Editor\_DevToView](editor_devtoview) | Converts the device (client) coordinates of a specified position to the display coordinates. |
| [Editor\_DocGetConfigA](editor_docgetconfiga) | Retrieves the selected configuration name for the specified document as an ANSI string. |
| [Editor\_DocGetConfigW](editor_docgetconfigw) | Retrieves the selected configuration name for the specified document as a Unicode string. |
| [Editor\_DocGetLines](editor_docgetlines) | Retrieves the number of the lines for the specified document. |
| [Editor\_DocGetModified](editor_docgetmodified) | Retrieves the modified state of the text of the specified document. |
| [Editor\_DocInfo](editor_docinfo) | Retrieves or sets the value of one of the information parameters used by EmEditor. |
| [Editor\_DocInfoEx](editor_docinfoex) | Retrieves or sets the value of one of the information parameters used by EmEditor. |
| [Editor\_DocSaveFileA](editor_docsavefilea) | Saves the text of the specified document to a specified file (ANSI). |
| [Editor\_DocSaveFileW](editor_docsavefilew) | Saves the text of the specified document to a specified file (Unicode). |
| [Editor\_DocSetConfigA](editor_docsetconfiga) | Changes the specified document to a configuration specified by an ANSI string. |
| [Editor\_DocSetConfigW](editor_docsetconfigw) | Changes the specified document to a configuration specified by a Unicode string. |
| [Editor\_DoIdle](editor_doidle) | Refreshes the toolbar, the window title, the tab, and others. |
| [Editor\_EditColumn](editor_editcolumn) | Moves, copies, deletes, or combines specified columns of the current CSV document. |
| [Editor\_EditTemp](editor_edittemp) | Opens temporary text as a new document. |
| [Editor\_EnumConfig](editor_enumconfig) | Enumerates available configurations. |
| [Editor\_EnumHighlight](editor_enumhighlight) | Enumerates highlighted strings. |
| [Editor\_EmptyUndoBuffer](editor_emptyundobuffer) | Empties the buffer for the Undo and Redo commands. |
| [Editor\_ExecCommand](editor_execcommand) | Executes a specified command. |
| [Editor\_ExecPlugin](editor_execplugin) | Executes a specified plug-in. |
| [Editor\_ExtractFrequent](editor_extractfrequent) | Extracts frequently used strings into a new document. |
| [Editor\_Filter](editor_filter) | Filters the document with the specified string and settings. |
| [Editor\_FindA](editor_finda) | Searches an ANSI string. |
| [Editor\_FindInFiles](editor_findinfiles) | Searches for a string from multiple files in the specified path. |
| [Editor\_FindInFilesA](editor_findinfilesa) | Searches for an ANSI string from multiple files in the specified path. |
| [Editor\_FindInFilesW](editor_findinfilesw) | Searches for a Unicode string from multiple files in the specified path. |
| [Editor\_FindRegex](editor_findregex) | Searches a string for a regular expression. |
| [Editor\_FindReplace](editor_findreplace) | Searches or replaces a string. |
| [Editor\_FindW](editor_findw) | Searches a Unicode string. |
| [Editor\_Free](editor_free) | Frees a specified plug-in. |
| [Editor\_GetAccelArray](editor_getaccelarray) | Retrieves the array of the shortcut keys. |
| [Editor\_GetActiveString](editor_getactivestring) | Retrieves the active string. |
| [Editor\_GetAnchorPos](editor_getanchorpos) | Retrieves the origin point of the selection. |
| [Editor\_GetAttr](editor_getattr) | Retrieves the configurations and attributes at the specified position. |
| [Editor\_GetCaretPos](editor_getcaretpos) | Retrieves the current cursor position. |
| [Editor\_GetCell](editor_getcell) | Retrieves the Unicode text on the specified cell. |
| [Editor\_GetClip](editor_getclip) | Retrieves text at the specified position in the Clipboard history. |
| [Editor\_GetClipPos](editor_getclippos) | Retrieves the current position in the Clipboard history. |
| [Editor\_GetCmdID](editor_getcmdid) | Obtains the plug-in command ID. |
| [Editor\_GetColor](editor_getcolor) | Retrieves the text and background colors and style for the specified part. |
| [Editor\_GetColumn](editor_getcolumn) | Gets a column of text in CSV mode. |
| [Editor\_GetConfigA](editor_getconfiga) | Retrieves the selected configuration name as an ANSI string. |
| [Editor\_GetConfigW](editor_getconfigw) | Retrieves the selected configuration name as a Unicode string. |
| [Editor\_GetDroppedFile](editor_getdroppedfile) | Retrieves the most recently dropped file. |
| [Editor\_GetFilter](editor_getfilter) | Retrieves the filter strings and settings for the current document. |
| [Editor\_GetLineA](editor_getlinea) | Retrieves the ANSI text on the specified line. |
| [Editor\_GetLines](editor_getlines) | Retrieves the number of the lines for the current document. |
| [Editor\_GetLineW](editor_getlinew) | Retrieves the Unicode text on the specified line. |
| [Editor\_GetMargin](editor_getmargin) | Retrieves the margin size. |
| [Editor\_GetModified](editor_getmodified) | Retrieves the modified state of the text. |
| [Editor\_GetMultiSel](editor_getmultisel) | Retrieves the information of a specified selection when multiple selections are available. |
| [Editor\_GetOutlineLevel](editor_getoutlinelevel) | Retrieves the outline level for the specified logical line. |
| [Editor\_GetOutputString](editor_getoutputstring) | Retrieves the text in the Output Bar. |
| [Editor\_GetPageSize](editor_getpagesize) | Retrieves a page size. |
| [Editor\_GetRef](editor_getref) | Retrieves the reference number of a specified plug-in. |
| [Editor\_GetRedraw](editor_getredraw) | Retrieves the flag that allows changes in EmEditor to be redrawn or prevents changes in EmEditor to be redrawn. |
| [Editor\_GetScrollPos](editor_getscrollpos) | Retrieves the current positions of the scroll bars. |
| [Editor\_GetSelEnd](editor_getselend) | Retrieves the ending character position of the selection. |
| [Editor\_GetSelLength](editor_getsellength) | Retrieves the length of the selected text. |
| [Editor\_GetSelStart](editor_getselstart) | Retrieves the starting character position of the selection. |
| [Editor\_GetSelTextA](editor_getseltexta) | Retrieves the selected ANSI text. |
| [Editor\_GetSelTextW](editor_getseltextw) | Retrieves the selected Unicode text. |
| [Editor\_GetSelType](editor_getseltype) | Obtains the type of selection status. |
| [Editor\_GetSelTypeEx](editor_getseltypeex) | Obtains the type of selection status. |
| [Editor\_GetStatusA](editor_getstatusa) | Retrieves the ANSI text displayed on the status bar. |
| [Editor\_GetStatusW](editor_getstatusw) | Retrieves the Unicode text displayed on the status bar. |
| [Editor\_GetTextW](editor_gettextw) | Retrieves the document text. |
| [Editor\_GetUnicodeName](editor_getunicodename) | Retrieves the Unicode name of the specified character or string. |
| [Editor\_GetVersion](editor_getversion) | Returns the version number. |
| [Editor\_GetVersionEx](editor_getversion) | Returns the version number and the product type. |
| [Editor\_GetWord](editor_getword) | Retrieves a word at the cursor position. |
| [Editor\_Help](editor_help) | Displays the specified page of the Help. |
| [Editor\_Info](editor_info) | Retrieves or sets the value of one of the information parameters used by EmEditor. |
| [Editor\_InsertA](editor_inserta) | Inserts an ANSI string into the current cursor position. |
| [Editor\_InsertClip](editor_insertclip) | Inserts text at the specified position in the Clipboard history. |
| [Editor\_InsertFileA](editor_insertfilea) | Inserts the specified file contents at the cursor (ANSI). |
| [Editor\_InsertFileW](editor_insertfilew) | Inserts the specified file contents at the cursor (Unicode). |
| [Editor\_InsertStringA](editor_insertstringa) | Inserts an ANSI string at the current cursor position. This may overwrite the existing string depending on the current properties. |
| [Editor\_InsertStringW](editor_insertstringw) | Inserts a Unicode string into the current cursor position. This may overwrite the existing string depending on the current Properties. |
| [Editor\_InsertW](editor_insertw) | Inserts a Unicode string at the current cursor position. |
| [Editor\_IsCharHalfOrFull](editor_ischarhalforfull) | Determines whether a specified character is a half-width or full-width character. It can also count the total widths of the specified string. |
| [Editor\_Join](editor_join) | Combines two CSV documents specifying key columns, using a method similar to JOIN operations, and creates a new document. |
| [Editor\_KeyboardProp](editor_keyboardprop) | Displays the Keyboard Properties for the specified command ID and configuration. |
| [Editor\_LineFromChar](editor_linefromchar) | Retrieves the index of the line that contains the specified character index (the serial position). |
| [Editor\_LineIndex](editor_lineindex) | Retrieves the character index of the first character of a specified line in EmEditor. |
| [Editor\_LoadConfigA](editor_loadconfiga) | Reloads a configuration which is specified by name as an ANSI string. |
| [Editor\_LoadConfigW](editor_loadconfigw) | Reloads a configuration which is specified by name as a Unicode string. |
| [Editor\_LoadFileA](editor_loadfilea) | Loads a specified file into EmEditor (ANSI). |
| [Editor\_LoadFileW](editor_loadfilew) | Loads a specified file into EmEditor (Unicode). |
| [Editor\_LogicalToSerial](editor_logicaltoserial) | Converts the logical coordinates to the serial position. |
| [Editor\_LogicalToView](editor_logicaltoview) | Converts the logical coordinates to the display coordinates. |
| [Editor\_ManageDuplicates](editor_manageduplicates) | Deletes or bookmarks duplicate lines. |
| [Editor\_MatchRegex](editor_matchregex) | Determines whether a string matches a specified regular expression. |
| [Editor\_Numbering](editor_numbering) | Inserts numbering at the cursor position or vertical selection. |
| [Editor\_OutputDir](editor_outputdir) | Sets the current directory for the Output Bar. |
| [Editor\_OutputProcess](editor_outputprocess) | Runs a program and redirects its output to the Output Bar. |
| [Editor\_OutputString](editor_outputstring) | Appends a string to the Output Bar. |
| [Editor\_OverwriteA](editor_overwritea) | Inserts an ANSI string by overwriting the existing string at the current cursor position. |
| [Editor\_OverwriteW](editor_overwritew) | Inserts a Unicode string by overwriting the existing string at the current cursor position. |
| [Editor\_PivotTable](editor_pivottable) | Creates a pivot table in the CSV document. |
| [Editor\_QueryStatus](editor_querystatus) | Queries the status of the command, whether the command is enabled, and whether  the status has been checked. |
| [Editor\_QueryString](editor_querystring) | Queries the string associated with the specified command. |
| [Editor\_QueryStringEx](editor_querystringex) | Queries the string associated with the specified command. This inline function supports a long path exceeding MAX\_PATH. |
| [Editor\_RearrangeColumns](editor_rearrangecolumns) | Rearranges CSV columns. |
| [Editor\_Redraw](editor_redraw) | Allows changes in EmEditor to be redrawn, or prevents changes in EmEditor from being redrawn. |
| [Editor\_RegQueryValue](editor_regqueryvalue) | Queries a value from the Registry or an INI file depending on the EmEditor settings. |
| [Editor\_RegSetValue](editor_regsetvalue) | Sets a value into the Registry or an INI file depending on the EmEditor settings. |
| [Editor\_Release](editor_release) | Decrements the reference number of the plug-in. |
| [Editor\_RemoveClip](editor_removeclip) | Removes text at the specified position in the Clipboard history. |
| [Editor\_ReplaceA](editor_replacea) | Replaces an ANSI string. |
| [Editor\_ReplaceW](editor_replacew) | Replaces a Unicode string. |
| [Editor\_ReplaceInFiles](editor_replaceinfiles) | Replaces a string in multiple files in the specified location. |
| [Editor\_ReplaceInFilesA](editor_replaceinfilesa) | Replaces an ANSI string in multiple files in the specified location. |
| [Editor\_ReplaceInFilesW](editor_replaceinfilesw) | Replaces a Unicode string in multiple files in the specified location. |
| [Editor\_RotateClip](editor_rotateclip) | Rotates the current position in the Clipboard history. |
| [Editor\_RunMacro](editor_runmacro) | Runs a macro. |
| [Editor\_SaveFileA](editor_savefilea) | Saves the text to a specified file (ANSI). |
| [Editor\_SaveFileW](editor_savefilew) | Saves the text to a specified file (Unicode). |
| [Editor\_SaveTemp](editor_savetemp) | Saves the temporary text. |
| [Editor\_SerialToLogical](editor_serialtological) | Converts the serial position to the logical coordinates. |
| [Editor\_SetAnchorPos](editor_setanchorpos) | Sets the origin point of the selection. |
| [Editor\_SetCaretPos](editor_setcaretpos) | Moves the cursor position. |
| [Editor\_SetCaretPosEx](editor_setcaretposex) | Moves the cursor position and optionally extends the selection. |
| [Editor\_SetCell](editor_setcell) | Sets the text on the specified cell. |
| [Editor\_SetClipPos](editor_setclippos) | Sets the current position in the Clipboard history. |
| [Editor\_SetColumn](editor_setcolumn) | Sets a column of text in CSV mode. |
| [Editor\_SetConfigA](editor_setconfiga) | Changes to a configuration specified by an ANSI string. |
| [Editor\_SetConfigW](editor_setconfigw) | Changes to a configuration specified by a Unicode string. |
| [Editor\_SetModified](editor_setmodified) | Changes the modified state of the text. |
| [Editor\_SetMultiSel](editor_setmultisel) | Sets the information of a specified selection when multiple selections are available. |
| [Editor\_SetOutlineArray](editor_setoutlinearray) | Sets the outline levels for the specified multiple lines. |
| [Editor\_SetOutlineLevel](editor_setoutlinelevel) | Sets the outline level for the specified logical line. |
| [Editor\_SetScrollPos](editor_setscrollpos) | Specifies the scroll bars position. |
| [Editor\_SetScrollPosEx](editor_setscrollposex) | Specifies the scroll bars position. |
| [Editor\_SetSelLength](editor_setsellength) | Changes the character length of the selection. |
| [Editor\_SetSelType](editor_setseltype) | Sets the type of selection status. |
| [Editor\_SetSelTypeEx](editor_setseltypeex) | Sets the type of selection status. |
| [Editor\_SetSelView](editor_setselview) | Changes the starting and ending position of the selection. |
| [Editor\_SetStatusA](editor_setstatusa) | Displays an ANSI message on the status bar. |
| [Editor\_SetStatusW](editor_setstatusw) | Displays a Unicode message on the status bar. |
| [Editor\_ShowOutline](editor_showoutline) | Shows or hides the outline. |
| [Editor\_ShowTip](editor_showtip) | Shows or hides the tooltip. |
| [Editor\_Sort](editor_sort) | Sorts the document. |
| [Editor\_SplitColumn](editor_splitcolumn) | Splits specified columns of the current CSV document. |
| [Editor\_ToolbarClose](editor_toolbarclose) | Closes a custom toolbar. |
| [Editor\_ToolbarOpen](editor_toolbaropen) | Opens a custom toolbar. |
| [Editor\_ToolbarShow](editor_toolbarshow) | Shows or hides a custom toolbar. |
| [Editor\_Unpivot](editor_unpivot) | Converts columns into rows by flattening the CSV data. |
| [Editor\_UpdateToolbar](editor_updatetoolbar) | Updates a button status in a toolbar. |
| [Editor\_ViewToDev](editor_viewtodev) | Converts the display coordinates of a specified position to the device (client) coordinates. |
| [Editor\_ViewToLogical](editor_viewtological) | Converts the display coordinates of a specified position to the logical coordinates. |

```{toctree}
:maxdepth: 1
:hidden:
editor_activatetemp
editor_addref
editor_autofill
editor_batchfindinfiles
editor_batchfindreplace
editor_batchreplaceinfiles
editor_closetemp
editor_compare
editor_convert
editor_convertcsv
editor_custombarclose
editor_custombaropen
editor_devtoview
editor_docgetconfiga
editor_docgetconfigw
editor_docgetlines
editor_docgetmodified
editor_docinfo
editor_docinfoex
editor_docsavefilea
editor_docsavefilew
editor_docsetconfiga
editor_docsetconfigw
editor_doidle
editor_editcolumn
editor_edittemp
editor_emptyundobuffer
editor_enumconfig
editor_enumhighlight
editor_execcommand
editor_execplugin
editor_extractfrequent
editor_filter
editor_finda
editor_findinfiles
editor_findinfilesa
editor_findinfilesw
editor_findregex
editor_findreplace
editor_findw
editor_free
editor_getaccelarray
editor_getactivestring
editor_getanchorpos
editor_getattr
editor_getcaretpos
editor_getcell
editor_getclip
editor_getclippos
editor_getcmdid
editor_getcolor
editor_getcolumn
editor_getconfiga
editor_getconfigw
editor_getdroppedfile
editor_getfilter
editor_getlinea
editor_getlines
editor_getlinew
editor_getmargin
editor_getmodified
editor_getmultisel
editor_getoutlinelevel
editor_getoutputstring
editor_getpagesize
editor_getredraw
editor_getref
editor_getscrollpos
editor_getselend
editor_getsellength
editor_getselstart
editor_getseltexta
editor_getseltextw
editor_getseltype
editor_getseltypeex
editor_getstatusa
editor_getstatusw
editor_gettextw
editor_getunicodename
editor_getversion
editor_getword
editor_help
editor_info
editor_inserta
editor_insertclip
editor_insertfilea
editor_insertfilew
editor_insertstringa
editor_insertstringw
editor_insertw
editor_ischarhalforfull
editor_join
editor_keyboardprop
editor_linefromchar
editor_lineindex
editor_loadconfiga
editor_loadconfigw
editor_loadfilea
editor_loadfilew
editor_logicaltoserial
editor_logicaltoview
editor_manageduplicates
editor_matchregex
editor_numbering
editor_outputdir
editor_outputprocess
editor_outputstring
editor_overwritea
editor_overwritew
editor_pivottable
editor_querystatus
editor_querystring
editor_querystringex
editor_rearrangecolumns
editor_redraw
editor_regqueryvalue
editor_regsetvalue
editor_release
editor_removeclip
editor_replacea
editor_replaceinfiles
editor_replaceinfilesa
editor_replaceinfilesw
editor_replacew
editor_rotateclip
editor_runmacro
editor_savefilea
editor_savefilew
editor_savetemp
editor_serialtological
editor_setanchorpos
editor_setcaretpos
editor_setcaretposex
editor_setcell
editor_setclippos
editor_setcolumn
editor_setconfiga
editor_setconfigw
editor_setmodified
editor_setmultisel
editor_setoutlinearray
editor_setoutlinelevel
editor_setscrollpos
editor_setscrollposex
editor_setsellength
editor_setseltype
editor_setseltypeex
editor_setselview
editor_setstatusa
editor_setstatusw
editor_showoutline
editor_showtip
editor_sort
editor_splitcolumn
editor_toolbarclose
editor_toolbaropen
editor_toolbarshow
editor_unpivot
editor_updatetoolbar
editor_viewtodev
editor_viewtological
```
