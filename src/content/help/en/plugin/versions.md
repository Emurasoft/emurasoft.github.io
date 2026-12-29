# New Functions by Version

This page lists the functions, structures, and constants that were added to the header file `plugin.h` in each version of EmEditor. If your plug-in uses one of them, it needs this version or a later one. {{win}}

[Sharing a Plug-in (Tutorial)](tutorial/share) shows how to check the version of EmEditor. Everything that is not on this page is available in Version 6.00 and all later versions, or its own page or table row says from which version it is available. For each function in the list, there is also a [message](message/index) with a similar name. New commands are not listed here: see [List of Command IDs](cmdid/list) and [Version History](../history/index).

## Version 26.5

- [EE\_INFO commands](message/ee_info): EI\_GET\_TOOLBAR\_ICON\_STYLE, EI\_GET\_TOOLBAR\_TEXT\_COLOR

## Version 26.4

- Structures: [FAST\_VIEW\_DIFF\_PATH\_INFO](structure/fast_view_diff_path_info)
- [EE\_INFO commands](message/ee_info): EI\_GET\_FAST\_VIEW\_DIFF\_PATH

## Version 26.3

- [EE\_INFO commands](message/ee_info): EI\_GET\_FAST\_VIEW

## Version 26.2

- Functions: [Editor\_GetTextW](macro/editor_gettextw) (26.2.7)

## Version 26.1

- Functions: [Editor\_GetSelLength](macro/editor_getsellength)
- Constants: SORT\_MOVE\_CURSOR

## Version 25.4

- Constants: FLAG\_FIND\_TRUNCATE, TEMP\_INFO\_NO\_ID (25.4.3)

## Version 25.3

- Constants: SORT\_SIMILARITY

## Version 25.1

- [EE\_INFO commands](message/ee_info): EI\_BRING\_CUSTOM\_BAR\_TOP, EI\_RESET\_BOOKMARK
- [Messages to plug-ins](plugin_message/index): EPGI\_USE\_CUSTOM\_BAR
- Constants: REG\_QUERY\_DEFAULT (25.1.3)

## Version 25.0

- [EE\_INFO commands](message/ee_info): EI\_IS\_CHATAI\_INSTALLED
- Constants: FLAG\_HTML\_TO\_MARKDOWN, FLAG\_HTML\_TO\_TEXT, FLAG\_MARKDOWN\_TO\_HTML, FLAG\_MARKDOWN\_TO\_TEXT

## Version 24.4

- [EE\_INFO commands](message/ee_info): EI\_GET\_MARKDOWN\_PREVIEW, EI\_SET\_MARKDOWN\_PREVIEW
- Constants: FLAG\_FIND\_REGEX\_ONIGMO\_PERL

## Version 24.0

- Constants: FLAG\_INDENT, FLAG\_UNINDENT, FREQ\_TYPE\_EMAIL, FREQ\_TYPE\_URI

## Version 23.1

- Constants: INSERT\_STRING\_BSTR

## Version 23.0

- [EE\_INFO commands](message/ee_info): EI\_OPEN\_WEB, EI\_SET\_WEB
- Constants: CSV\_PROMPT\_INVALID, CSV\_TRUNCATE\_UNFIT, SET\_COLUMN\_IGNORE\_INCONSISTENT

## Version 22.5

- Constants: FLAG\_DECODE\_MIME\_BASE64 (22.5.1), SMART\_COLOR\_INDICATOR\_BOOKMARK\_HOVERED

## Version 22.3

- Constants: SORT\_DIGIT\_GROUPING

## Version 22.2

- Constants: COMPARE\_QUICK (22.2.1), MACRO\_SYNC\_ONLY

## Version 22.1

- Functions: [Editor\_Convert](macro/editor_convert), [Editor\_RearrangeColumns](macro/editor_rearrangecolumns)
- Structures: [CONVERT\_INFO](structure/convert_info), [REARRANGE\_COLUMNS\_INFO](structure/rearrange_columns_info)
- Constants: MACRO\_LANG\_V8, SORT\_COLUMNS, SPLIT\_DONT\_DISCARD\_EXTRA, STATUS\_FLAG\_ERASE\_SHORTLY (22.1.3), STATUS\_FLAG\_ERROR (22.1.3), STATUS\_FLAG\_MESSAGE (22.1.3), STATUS\_FLAG\_NONE (22.1.3), STATUS\_FLAG\_WARNING (22.1.3)

## Version 22.0

- Constants: CI\_GET\_CLIP\_TYPE, FLAG\_FIND\_FUZZY, JOIN\_FLAG\_FUZZY

## Version 21.9

- Functions: [Editor\_ExtractFrequent](macro/editor_extractfrequent)
- Structures: [EXTRACT\_FREQUENT\_INFO](structure/extract_frequent_info)

## Version 21.8

- Functions: [Editor\_DocInfoEx](macro/editor_docinfoex)
- Structures: [INFO\_EX\_DATA](structure/info_ex_data)
- [EE\_INFO commands](message/ee_info): EI\_DOC\_TO\_INDEX\_REAL, EI\_GET\_CONFIG, EI\_GET\_TITLE, EI\_INDEX\_TO\_DOC\_REAL, EI\_SAVE\_FILE, EI\_SET\_CONFIG, EI\_SET\_TITLE
- Constants: COMPARE\_SPLIT\_VIEW\_ONLY, FLAG\_REAL\_DOC\_INDEX

## Version 21.7

- Constants: COMPARE\_SPLIT\_VERT, FLAG\_FIND\_MULTI, LFI\_DONT\_ADD\_RECENT

## Version 21.6

- [EE\_INFO commands](message/ee_info): EI\_SET\_FILE\_NAMEW
- Constants: FLAG\_FIND\_LINK\_FILE

## Version 21.5

- Structures: [SUM\_INFO](structure/sum_info)
- [EE\_INFO commands](message/ee_info): EI\_GET\_SUM
- Constants: SMART\_COLOR\_INVALID\_CHAR

## Version 21.4

- Functions: [Editor\_PivotTable](macro/editor_pivottable), [Editor\_Unpivot](macro/editor_unpivot)
- Structures: [PIVOT\_TABLE\_INFO](structure/pivot_table_info), [UNPIVOT\_INFO](structure/unpivot_info)
- [EE\_INFO commands](message/ee_info): EI\_GET\_SPLIT
- Constants: FLAG\_CAPITALIZE\_L, FLAG\_DECODE\_BASE64, FLAG\_DECODE\_BASE64\_UTF8, FLAG\_ENCODE\_BASE64, FLAG\_ENCODE\_BASE64\_UTF8, FLAG\_MAKE\_LOWER\_L, FLAG\_MAKE\_UPPER\_L, FLAG\_TRIM\_LEFT, FLAG\_TRIM\_RIGHT

## Version 21.3

- Constants: FLAG\_DECODE\_HTML\_CHAR\_REF, FLAG\_DECODE\_PERCENT, FLAG\_DECODE\_PERCENT\_UTF8, FLAG\_DECODE\_UCN, FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF, FLAG\_ENCODE\_HTML\_CHAR\_REF, FLAG\_ENCODE\_PERCENT, FLAG\_ENCODE\_PERCENT\_UTF8, FLAG\_ENCODE\_UCN

## Version 21.0

- Constants: CI\_CLIP\_AVAILABLE, CI\_FLAG\_HTML, COLUMN\_DELETE, COLUMN\_SELECT, COLUMN\_SELECT\_NO\_HEADINGS

## Version 20.9

- [EE\_INFO commands](message/ee_info): EI\_GET\_SYNC
- [Messages to plug-ins](plugin_message/index): [EP\_SYNC\_NOW](plugin_message/ep_sync_now)

## Version 20.8

- [EE\_INFO commands](message/ee_info): EI\_ENABLE\_WM\_CHAR

## Version 20.7

- [EE\_INFO commands](message/ee_info): EI\_GET\_HIDE\_QUOTES, EI\_GET\_VIEW\_FONT, EI\_SET\_HIDE\_QUOTES

## Version 20.6

- Functions: [Editor\_QueryStringEx](macro/editor_querystringex)
- Structures: [QUERY\_STRING\_INFO](structure/query_string_info), [STRING\_BUF](structure/string_buf)
- [EE\_INFO commands](message/ee_info): EI\_GET\_FILE\_NAME\_EX

## Version 20.5

- [EE\_INFO commands](message/ee_info): EI\_INIT\_LISTVIEW, EI\_IS\_VERY\_DARK, EI\_WM\_CTLCOLOR, EI\_WM\_INITDIALOG, EI\_WM\_THEMECHANGED
- Constants: FLAG\_COL\_CONT

## Version 20.4

- Constants: FLAG\_FIND\_FILE\_AND\_MATCHED, FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED

## Version 20.2

- Functions: [Editor\_SetMultiSel](macro/editor_setmultisel)
- Constants: COLUMN\_SPLIT\_TO\_NONE

## Version 20.1

- Structures: [CELL\_LOGICAL\_INFO](structure/cell_logical_info), [FILE\_POS\_INFO](structure/file_pos_info)
- [EE\_INFO commands](message/ee_info): EI\_CELL\_TO\_LOGICAL, EI\_FILE\_POS\_TO\_LOGICAL, EI\_LOGICAL\_TO\_CELL, EI\_LOGICAL\_TO\_FILE\_POS
- Constants: CI\_MOVE\_CLIP, FLAG\_FILTER\_BEGIN, FLAG\_FILTER\_END

## Version 20.0

- Functions: [Editor\_BatchFindInFiles](macro/editor_batchfindinfiles), [Editor\_BatchReplaceInFiles](macro/editor_batchreplaceinfiles)
- Structures: [BATCH\_GREP\_INFO](structure/batch_grep_info)
- Constants: JOIN\_FLAG\_CONTAIN, JOIN\_FLAG\_END\_WITH, JOIN\_FLAG\_MATCH\_SPLIT\_BOTH, JOIN\_FLAG\_MATCH\_SPLIT\_ONE, JOIN\_FLAG\_START\_WITH, JOIN\_FLAG\_SWAP, SORT\_REMOVE\_EMPTY

## Version 19.9

- Functions: [Editor\_BatchFindReplace](macro/editor_batchfindreplace), [Editor\_SplitColumn](macro/editor_splitcolumn)
- Structures: [BATCH\_INFO](structure/batch_info), [SPLIT\_COLUMN\_INFO](structure/split_column_info)

## Version 19.8

- Functions: [Editor\_ConvertCsv](macro/editor_convertcsv)
- Structures: [CONVERT\_CSV\_INFO](structure/convert_csv_info)
- Constants: FLAG\_FIND\_OUTPUT\_ENCODING, FLAG\_NORM\_FORM\_C, FLAG\_NORM\_FORM\_D, FLAG\_NORM\_FORM\_KC, FLAG\_NORM\_FORM\_KD, SORT\_GROUP\_IDENTICAL

## Version 19.7

- Functions: [Editor\_EditColumn](macro/editor_editcolumn)
- Structures: [EDIT\_COLUMN\_INFO](structure/edit_column_info)

## Version 19.5

- Constants: FLAG\_FIND\_COUNT\_FREQUENCY

## Version 19.1

- Functions: [Editor\_GetUnicodeName](macro/editor_getunicodename), [Editor\_Numbering](macro/editor_numbering)
- Structures: [NUMBERING\_INFO](structure/numbering_info), [UNICODE\_NAME\_INFO](structure/unicode_name_info)
- [EE\_INFO commands](message/ee_info): EI\_GET\_CHAR\_TYPE
- Constants: FLAG\_CONVERT\_CUSTOM, FLAG\_RIGHT\_DOUBLE\_QUOTATION, FLAG\_RIGHT\_SINGLE\_QUOTATION

## Version 19.0

- Constants: MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY, SORT\_INSPECT\_NOT\_SEL\_ONLY, SORT\_REVERSE

## Version 18.9

- Constants: SORT\_IPV4, SORT\_IPV6

## Version 18.8

- Constants: FLAG\_JAPANESE\_YEN, FLAG\_KOREAN\_WON

## Version 17.8

- Constants: SMART\_COLOR\_OPEN\_FILTER

## Version 17.7

- Functions: [Editor\_Compare](macro/editor_compare)
- Structures: [COMPARE\_INFO](structure/compare_info)

## Version 17.6

- Constants: MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS, SORT\_UNQUOTE\_CELLS

## Version 17.5

- Functions: [Editor\_AutoFill](macro/editor_autofill)
- Structures: [AUTOFILL\_INFO](structure/autofill_info)

## Version 17.4

- Constants: FLAG\_FIND\_BOL, FLAG\_FIND\_EOL, FLAG\_FIND\_LOOKAROUND

## Version 17.2

- [EE\_INFO commands](message/ee_info): EI\_GET\_CLIENT\_RECT\_NO\_BARS, EI\_VALIDATE\_CSV

## Version 17.0

- [EE\_INFO commands](message/ee_info): EI\_GET\_REGISTERED\_NAME

## Version 16.9

- Functions: [Editor\_GetActiveString](macro/editor_getactivestring), [Editor\_ShowTip](macro/editor_showtip)
- Structures: [ACTIVE\_STRING\_INFO](structure/active_string_info), [TIP\_INFO](structure/tip_info)

## Version 16.8

- Functions: [Editor\_GetColumn](macro/editor_getcolumn)

## Version 16.7

- Functions: [Editor\_SetCell](macro/editor_setcell), [Editor\_SetColumn](macro/editor_setcolumn)
- Structures: [COLUMN\_STRUCT](structure/column_struct)

## Version 16.4

- Functions: [Editor\_ManageDuplicates](macro/editor_manageduplicates), [Editor\_Sort](macro/editor_sort)
- Structures: [COLUMN\_INFO](structure/column_info), [MANAGE\_DUPLICATES\_INFO](structure/manage_duplicates_info), [SORT\_INFO](structure/sort_info)

## Version 16.3

- [EE\_INFO commands](message/ee_info): EI\_GET\_DPI\_OPTIONS, EI\_SET\_DPI\_OPTIONS

## Version 16.0

- Functions: [Editor\_GetFilter](macro/editor_getfilter)
- Structures: [FILTER\_INFO\_EX](structure/filter_info_ex)

## Version 15.8

- [EE\_INFO commands](message/ee_info): EI\_GET\_CELL\_MODE, EI\_SET\_CELL\_MODE

## Version 15.7

- Functions: [Editor\_FindInFiles](macro/editor_findinfiles), [Editor\_FindReplace](macro/editor_findreplace), [Editor\_ReplaceInFiles](macro/editor_replaceinfiles)
- Structures: [FIND\_REGEX\_INFO\_EX](structure/find_regex_info_ex), [FIND\_REPLACE\_INFO](structure/find_replace_info), [GREP\_INFO\_EX](structure/grep_info_ex), [MATCH\_REGEX\_INFO\_EX](structure/match_regex_info_ex)

## Version 15.5

- Functions: [Editor\_ExecPlugin](macro/editor_execplugin)
- Structures: [EXEC\_PLUGIN\_INFO](structure/exec_plugin_info)
- [Messages to plug-ins](plugin_message/index): [EP\_USER\_MSG](plugin_message/ep_user_msg)

## Version 15.4

- [EE\_INFO commands](message/ee_info): EI\_GET\_PRINT\_PAGES

## Version 15.2

- [EE\_INFO commands](message/ee_info): EI\_GET\_CSV

## Version 15.0

- Constants: FLAG\_FIND\_LOGICAL\_OR

## Version 14.8

- Functions: [Editor\_Join](macro/editor_join)
- Structures: [JOIN\_INFO](structure/join_info)
- Constants: FLAG\_FIND\_REMOVE\_LAST

## Version 14.7

- Functions: [Editor\_Filter](macro/editor_filter), [Editor\_GetCell](macro/editor_getcell)
- Structures: [FILTER\_INFO](structure/filter_info), [GET\_CELL\_INFO](structure/get_cell_info)
- Constants: FLAG\_FIND\_NEGATIVE

## Version 14.6

- [EE\_INFO commands](message/ee_info): EI\_GET\_HEADING\_LINES, EI\_GET\_NARROWING\_BOTTOM, EI\_GET\_NARROWING\_TOP, EI\_SET\_HEADING\_LINES, EI\_SET\_NARROWING\_BOTTOM, EI\_SET\_NARROWING\_TOP
- Constants: FLAG\_FIND\_EXTRACT, FLAG\_FIND\_FILTER, FLAG\_FIND\_SEL\_ONLY

## Version 14.4

- Functions: [Editor\_GetColor](macro/editor_getcolor)
- Structures: [GET\_COLOR\_INFO](structure/get_color_info)
- [EE\_INFO commands](message/ee_info): EI\_GET\_DISCARD\_UNDO, EI\_SET\_DISCARD\_UNDO

## Version 14.1

- Constants: SMART\_COLOR\_BOOKMARK

## Version 14.0

- Constants: FLAG\_FIND\_OUTPUT\_DISPLAY

## Version 13.00

- Functions: [Editor\_GetMultiSel](macro/editor_getmultisel)
- Structures: [OUTLINE\_ARRAY\_INFO](structure/outline_array_info), [SEL\_INFO](structure/sel_info)
- [EE\_INFO commands](message/ee_info): EI\_GET\_CMD\_LIST\_SIZE
- [Events](event/index): EVENT\_UI\_CHANGED

## Version 12.00

- [EE\_INFO commands](message/ee_info): EI\_GET\_RES\_DLL\_INSTANCE

## Version 10.00

- Functions: [Editor\_GetWord](macro/editor_getword)
- [EE\_INFO commands](message/ee_info): EI\_GET\_ACTIVE\_DOC, EI\_GET\_LOC\_DLL\_INSTANCE, EI\_GET\_SYNC\_SESSION, EI\_SET\_ACTIVE\_DOC
- Constants: FLAG\_GET\_CRLF\_BYTE

## Version 9.00

- Functions: [Editor\_ActivateTemp](macro/editor_activatetemp), [Editor\_CloseTemp](macro/editor_closetemp), [Editor\_EditTemp](macro/editor_edittemp), [Editor\_GetAttr](macro/editor_getattr), [Editor\_GetClip](macro/editor_getclip), [Editor\_GetClipPos](macro/editor_getclippos), [Editor\_GetOutputString](macro/editor_getoutputstring), [Editor\_InsertClip](macro/editor_insertclip), [Editor\_RemoveClip](macro/editor_removeclip), [Editor\_RotateClip](macro/editor_rotateclip), [Editor\_RunMacro](macro/editor_runmacro), [Editor\_SaveTemp](macro/editor_savetemp), [Editor\_SetClipPos](macro/editor_setclippos)
- Structures: [ATTR\_INFO](structure/attr_info), [CLIP\_INFO](structure/clip_info), [HISTORY\_INFO](structure/history_info), [RUN\_MACRO\_INFO](structure/run_macro_info), [TEMP\_INFO](structure/temp_info)
- [EE\_INFO commands](message/ee_info): EI\_COMBINE\_HISTORY, EI\_GET\_BAR\_BACK\_COLOR, EI\_GET\_BAR\_TEXT\_COLOR, EI\_GET\_RETURN\_TYPE
- [Events](event/index): EVENT\_HISTORY, EVENT\_TEMP\_SAVING
- [Messages to plug-ins](plugin_message/index): [EP\_DISABLE\_AUTO\_COMPLETE](plugin_message/ep_disable_auto_complete)

## Version 8.00

- Functions: [Editor\_GetDroppedFile](macro/editor_getdroppedfile)
- [EE\_INFO commands](message/ee_info): EI\_GET\_LANGUAGE, EI\_USE\_INI
- [Events](event/index): EVENT\_DROPPED, EVENT\_SAVING
- [Messages to plug-ins](plugin_message/index): [EP\_USE\_DROPPED\_FILES](plugin_message/ep_use_dropped_files)

## Version 7.00

- Functions: [Editor\_DocGetLines](macro/editor_docgetlines), [Editor\_EnumHighlight](macro/editor_enumhighlight), [Editor\_GetAccelArray](macro/editor_getaccelarray), [Editor\_Help](macro/editor_help), [Editor\_KeyboardProp](macro/editor_keyboardprop), [Editor\_OutputDir](macro/editor_outputdir), [Editor\_OutputString](macro/editor_outputstring), [Editor\_QueryString](macro/editor_querystring), [Editor\_RegQueryValue](macro/editor_regqueryvalue), [Editor\_RegSetValue](macro/editor_regsetvalue), [Editor\_ToolbarClose](macro/editor_toolbarclose), [Editor\_ToolbarOpen](macro/editor_toolbaropen), [Editor\_ToolbarShow](macro/editor_toolbarshow)
- Structures: [REG\_QUERY\_VALUE\_INFO](structure/reg_query_value_info), [REG\_SET\_VALUE\_INFO](structure/reg_set_value_info), [TOOLBAR\_INFO](structure/toolbar_info)
- [EE\_INFO commands](message/ee_info): EI\_GET\_CURRENT\_FOLDER, EI\_IS\_LARGE\_DOC
- [Events](event/index): EVENT\_TOOLBAR\_CLOSED, EVENT\_TOOLBAR\_SHOW
- Constants: POS\_SCROLL\_ALWAYS

## Version 6.00

- Functions: [Editor\_CustomBarClose](macro/editor_custombarclose), [Editor\_CustomBarOpen](macro/editor_custombaropen), [Editor\_EnumConfig](macro/editor_enumconfig), [Editor\_FindRegex](macro/editor_findregex), [Editor\_GetOutlineLevel](macro/editor_getoutlinelevel), [Editor\_MatchRegex](macro/editor_matchregex), [Editor\_SetOutlineLevel](macro/editor_setoutlinelevel), [Editor\_ShowOutline](macro/editor_showoutline)
- Structures: [CUSTOM\_BAR\_CLOSE\_INFO](structure/custom_bar_close_info), [CUSTOM\_BAR\_INFO](structure/custom_bar_info), [FIND\_REGEX\_INFO](structure/find_regex_info), [MATCH\_REGEX\_INFO](structure/match_regex_info)
- [Events](event/index): EVENT\_CUSTOM\_BAR\_CLOSED, EVENT\_CUSTOM\_BAR\_CLOSING, EVENT\_IDLE
- [Messages to plug-ins](plugin_message/index): [EP\_PRE\_TRANSLATE\_MSG](plugin_message/ep_pre_translate_msg)
