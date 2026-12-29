# 各版本的新函式

本頁列出 EmEditor 每個版本在標頭檔 `plugin.h` 中新增的函式、結構和常數。如果您的外掛程式使用其中任何一項，就需要該版本或之後的版本。 {{win}}

如需檢查 EmEditor 版本的方法，請參閱[與其他人共用外掛程式 (教學)](tutorial/share)。未列在本頁的項目，在版本 6.00 和之後的所有版本中都可以使用，或者會在其各自的頁面或表格列中說明從哪個版本開始可以使用。清單中的每個函式也都有名稱相似的[訊息](message/index)。此處不會列出新的命令：請參閱[命令 ID 清單](cmdid/list)和[歷史記錄](../history/index)。

## 版本 26.5

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_TOOLBAR\_ICON\_STYLE、EI\_GET\_TOOLBAR\_TEXT\_COLOR

## 版本 26.4

- 結構：[FAST\_VIEW\_DIFF\_PATH\_INFO](structure/fast_view_diff_path_info)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_FAST\_VIEW\_DIFF\_PATH

## 版本 26.3

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_FAST\_VIEW

## 版本 26.2

- 函式：[Editor\_GetTextW](macro/editor_gettextw)（26.2.7）

## 版本 26.1

- 函式：[Editor\_GetSelLength](macro/editor_getsellength)
- 常數：SORT\_MOVE\_CURSOR

## 版本 25.4

- 常數：FLAG\_FIND\_TRUNCATE、TEMP\_INFO\_NO\_ID（25.4.3）

## 版本 25.3

- 常數：SORT\_SIMILARITY

## 版本 25.1

- [EE\_INFO 命令](message/ee_info)：EI\_BRING\_CUSTOM\_BAR\_TOP、EI\_RESET\_BOOKMARK
- [傳送到外掛程式的訊息](plugin_message/index)：EPGI\_USE\_CUSTOM\_BAR
- 常數：REG\_QUERY\_DEFAULT（25.1.3）

## 版本 25.0

- [EE\_INFO 命令](message/ee_info)：EI\_IS\_CHATAI\_INSTALLED
- 常數：FLAG\_HTML\_TO\_MARKDOWN、FLAG\_HTML\_TO\_TEXT、FLAG\_MARKDOWN\_TO\_HTML、FLAG\_MARKDOWN\_TO\_TEXT

## 版本 24.4

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_MARKDOWN\_PREVIEW、EI\_SET\_MARKDOWN\_PREVIEW
- 常數：FLAG\_FIND\_REGEX\_ONIGMO\_PERL

## 版本 24.0

- 常數：FLAG\_INDENT、FLAG\_UNINDENT、FREQ\_TYPE\_EMAIL、FREQ\_TYPE\_URI

## 版本 23.1

- 常數：INSERT\_STRING\_BSTR

## 版本 23.0

- [EE\_INFO 命令](message/ee_info)：EI\_OPEN\_WEB、EI\_SET\_WEB
- 常數：CSV\_PROMPT\_INVALID、CSV\_TRUNCATE\_UNFIT、SET\_COLUMN\_IGNORE\_INCONSISTENT

## 版本 22.5

- 常數：FLAG\_DECODE\_MIME\_BASE64（22.5.1）、SMART\_COLOR\_INDICATOR\_BOOKMARK\_HOVERED

## 版本 22.3

- 常數：SORT\_DIGIT\_GROUPING

## 版本 22.2

- 常數：COMPARE\_QUICK（22.2.1）、MACRO\_SYNC\_ONLY

## 版本 22.1

- 函式：[Editor\_Convert](macro/editor_convert)、[Editor\_RearrangeColumns](macro/editor_rearrangecolumns)
- 結構：[CONVERT\_INFO](structure/convert_info)、[REARRANGE\_COLUMNS\_INFO](structure/rearrange_columns_info)
- 常數：MACRO\_LANG\_V8、SORT\_COLUMNS、SPLIT\_DONT\_DISCARD\_EXTRA、STATUS\_FLAG\_ERASE\_SHORTLY（22.1.3）、STATUS\_FLAG\_ERROR（22.1.3）、STATUS\_FLAG\_MESSAGE（22.1.3）、STATUS\_FLAG\_NONE（22.1.3）、STATUS\_FLAG\_WARNING（22.1.3）

## 版本 22.0

- 常數：CI\_GET\_CLIP\_TYPE、FLAG\_FIND\_FUZZY、JOIN\_FLAG\_FUZZY

## 版本 21.9

- 函式：[Editor\_ExtractFrequent](macro/editor_extractfrequent)
- 結構：[EXTRACT\_FREQUENT\_INFO](structure/extract_frequent_info)

## 版本 21.8

- 函式：[Editor\_DocInfoEx](macro/editor_docinfoex)
- 結構：[INFO\_EX\_DATA](structure/info_ex_data)
- [EE\_INFO 命令](message/ee_info)：EI\_DOC\_TO\_INDEX\_REAL、EI\_GET\_CONFIG、EI\_GET\_TITLE、EI\_INDEX\_TO\_DOC\_REAL、EI\_SAVE\_FILE、EI\_SET\_CONFIG、EI\_SET\_TITLE
- 常數：COMPARE\_SPLIT\_VIEW\_ONLY、FLAG\_REAL\_DOC\_INDEX

## 版本 21.7

- 常數：COMPARE\_SPLIT\_VERT、FLAG\_FIND\_MULTI、LFI\_DONT\_ADD\_RECENT

## 版本 21.6

- [EE\_INFO 命令](message/ee_info)：EI\_SET\_FILE\_NAMEW
- 常數：FLAG\_FIND\_LINK\_FILE

## 版本 21.5

- 結構：[SUM\_INFO](structure/sum_info)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_SUM
- 常數：SMART\_COLOR\_INVALID\_CHAR

## 版本 21.4

- 函式：[Editor\_PivotTable](macro/editor_pivottable)、[Editor\_Unpivot](macro/editor_unpivot)
- 結構：[PIVOT\_TABLE\_INFO](structure/pivot_table_info)、[UNPIVOT\_INFO](structure/unpivot_info)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_SPLIT
- 常數：FLAG\_CAPITALIZE\_L、FLAG\_DECODE\_BASE64、FLAG\_DECODE\_BASE64\_UTF8、FLAG\_ENCODE\_BASE64、FLAG\_ENCODE\_BASE64\_UTF8、FLAG\_MAKE\_LOWER\_L、FLAG\_MAKE\_UPPER\_L、FLAG\_TRIM\_LEFT、FLAG\_TRIM\_RIGHT

## 版本 21.3

- 常數：FLAG\_DECODE\_HTML\_CHAR\_REF、FLAG\_DECODE\_PERCENT、FLAG\_DECODE\_PERCENT\_UTF8、FLAG\_DECODE\_UCN、FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF、FLAG\_ENCODE\_HTML\_CHAR\_REF、FLAG\_ENCODE\_PERCENT、FLAG\_ENCODE\_PERCENT\_UTF8、FLAG\_ENCODE\_UCN

## 版本 21.0

- 常數：CI\_CLIP\_AVAILABLE、CI\_FLAG\_HTML、COLUMN\_DELETE、COLUMN\_SELECT、COLUMN\_SELECT\_NO\_HEADINGS

## 版本 20.9

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_SYNC
- [傳送到外掛程式的訊息](plugin_message/index)：[EP\_SYNC\_NOW](plugin_message/ep_sync_now)

## 版本 20.8

- [EE\_INFO 命令](message/ee_info)：EI\_ENABLE\_WM\_CHAR

## 版本 20.7

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_HIDE\_QUOTES、EI\_GET\_VIEW\_FONT、EI\_SET\_HIDE\_QUOTES

## 版本 20.6

- 函式：[Editor\_QueryStringEx](macro/editor_querystringex)
- 結構：[QUERY\_STRING\_INFO](structure/query_string_info)、[STRING\_BUF](structure/string_buf)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_FILE\_NAME\_EX

## 版本 20.5

- [EE\_INFO 命令](message/ee_info)：EI\_INIT\_LISTVIEW、EI\_IS\_VERY\_DARK、EI\_WM\_CTLCOLOR、EI\_WM\_INITDIALOG、EI\_WM\_THEMECHANGED
- 常數：FLAG\_COL\_CONT

## 版本 20.4

- 常數：FLAG\_FIND\_FILE\_AND\_MATCHED、FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED

## 版本 20.2

- 函式：[Editor\_SetMultiSel](macro/editor_setmultisel)
- 常數：COLUMN\_SPLIT\_TO\_NONE

## 版本 20.1

- 結構：[CELL\_LOGICAL\_INFO](structure/cell_logical_info)、[FILE\_POS\_INFO](structure/file_pos_info)
- [EE\_INFO 命令](message/ee_info)：EI\_CELL\_TO\_LOGICAL、EI\_FILE\_POS\_TO\_LOGICAL、EI\_LOGICAL\_TO\_CELL、EI\_LOGICAL\_TO\_FILE\_POS
- 常數：CI\_MOVE\_CLIP、FLAG\_FILTER\_BEGIN、FLAG\_FILTER\_END

## 版本 20.0

- 函式：[Editor\_BatchFindInFiles](macro/editor_batchfindinfiles)、[Editor\_BatchReplaceInFiles](macro/editor_batchreplaceinfiles)
- 結構：[BATCH\_GREP\_INFO](structure/batch_grep_info)
- 常數：JOIN\_FLAG\_CONTAIN、JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH、JOIN\_FLAG\_MATCH\_SPLIT\_ONE、JOIN\_FLAG\_START\_WITH、JOIN\_FLAG\_SWAP、SORT\_REMOVE\_EMPTY

## 版本 19.9

- 函式：[Editor\_BatchFindReplace](macro/editor_batchfindreplace)、[Editor\_SplitColumn](macro/editor_splitcolumn)
- 結構：[BATCH\_INFO](structure/batch_info)、[SPLIT\_COLUMN\_INFO](structure/split_column_info)

## 版本 19.8

- 函式：[Editor\_ConvertCsv](macro/editor_convertcsv)
- 結構：[CONVERT\_CSV\_INFO](structure/convert_csv_info)
- 常數：FLAG\_FIND\_OUTPUT\_ENCODING、FLAG\_NORM\_FORM\_C、FLAG\_NORM\_FORM\_D、FLAG\_NORM\_FORM\_KC、FLAG\_NORM\_FORM\_KD、SORT\_GROUP\_IDENTICAL

## 版本 19.7

- 函式：[Editor\_EditColumn](macro/editor_editcolumn)
- 結構：[EDIT\_COLUMN\_INFO](structure/edit_column_info)

## 版本 19.5

- 常數：FLAG\_FIND\_COUNT\_FREQUENCY

## 版本 19.1

- 函式：[Editor\_GetUnicodeName](macro/editor_getunicodename)、[Editor\_Numbering](macro/editor_numbering)
- 結構：[NUMBERING\_INFO](structure/numbering_info)、[UNICODE\_NAME\_INFO](structure/unicode_name_info)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_CHAR\_TYPE
- 常數：FLAG\_CONVERT\_CUSTOM、FLAG\_RIGHT\_DOUBLE\_QUOTATION、FLAG\_RIGHT\_SINGLE\_QUOTATION

## 版本 19.0

- 常數：MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY、SORT\_INSPECT\_NOT\_SEL\_ONLY、SORT\_REVERSE

## 版本 18.9

- 常數：SORT\_IPV4、SORT\_IPV6

## 版本 18.8

- 常數：FLAG\_JAPANESE\_YEN、FLAG\_KOREAN\_WON

## 版本 17.8

- 常數：SMART\_COLOR\_OPEN\_FILTER

## 版本 17.7

- 函式：[Editor\_Compare](macro/editor_compare)
- 結構：[COMPARE\_INFO](structure/compare_info)

## 版本 17.6

- 常數：MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS、SORT\_UNQUOTE\_CELLS

## 版本 17.5

- 函式：[Editor\_AutoFill](macro/editor_autofill)
- 結構：[AUTOFILL\_INFO](structure/autofill_info)

## 版本 17.4

- 常數：FLAG\_FIND\_BOL、FLAG\_FIND\_EOL、FLAG\_FIND\_LOOKAROUND

## 版本 17.2

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_CLIENT\_RECT\_NO\_BARS、EI\_VALIDATE\_CSV

## 版本 17.0

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_REGISTERED\_NAME

## 版本 16.9

- 函式：[Editor\_GetActiveString](macro/editor_getactivestring)、[Editor\_ShowTip](macro/editor_showtip)
- 結構：[ACTIVE\_STRING\_INFO](structure/active_string_info)、[TIP\_INFO](structure/tip_info)

## 版本 16.8

- 函式：[Editor\_GetColumn](macro/editor_getcolumn)

## 版本 16.7

- 函式：[Editor\_SetCell](macro/editor_setcell)、[Editor\_SetColumn](macro/editor_setcolumn)
- 結構：[COLUMN\_STRUCT](structure/column_struct)

## 版本 16.4

- 函式：[Editor\_ManageDuplicates](macro/editor_manageduplicates)、[Editor\_Sort](macro/editor_sort)
- 結構：[COLUMN\_INFO](structure/column_info)、[MANAGE\_DUPLICATES\_INFO](structure/manage_duplicates_info)、[SORT\_INFO](structure/sort_info)

## 版本 16.3

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_DPI\_OPTIONS、EI\_SET\_DPI\_OPTIONS

## 版本 16.0

- 函式：[Editor\_GetFilter](macro/editor_getfilter)
- 結構：[FILTER\_INFO\_EX](structure/filter_info_ex)

## 版本 15.8

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_CELL\_MODE、EI\_SET\_CELL\_MODE

## 版本 15.7

- 函式：[Editor\_FindInFiles](macro/editor_findinfiles)、[Editor\_FindReplace](macro/editor_findreplace)、[Editor\_ReplaceInFiles](macro/editor_replaceinfiles)
- 結構：[FIND\_REGEX\_INFO\_EX](structure/find_regex_info_ex)、[FIND\_REPLACE\_INFO](structure/find_replace_info)、[GREP\_INFO\_EX](structure/grep_info_ex)、[MATCH\_REGEX\_INFO\_EX](structure/match_regex_info_ex)

## 版本 15.5

- 函式：[Editor\_ExecPlugin](macro/editor_execplugin)
- 結構：[EXEC\_PLUGIN\_INFO](structure/exec_plugin_info)
- [傳送到外掛程式的訊息](plugin_message/index)：[EP\_USER\_MSG](plugin_message/ep_user_msg)

## 版本 15.4

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_PRINT\_PAGES

## 版本 15.2

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_CSV

## 版本 15.0

- 常數：FLAG\_FIND\_LOGICAL\_OR

## 版本 14.8

- 函式：[Editor\_Join](macro/editor_join)
- 結構：[JOIN\_INFO](structure/join_info)
- 常數：FLAG\_FIND\_REMOVE\_LAST

## 版本 14.7

- 函式：[Editor\_Filter](macro/editor_filter)、[Editor\_GetCell](macro/editor_getcell)
- 結構：[FILTER\_INFO](structure/filter_info)、[GET\_CELL\_INFO](structure/get_cell_info)
- 常數：FLAG\_FIND\_NEGATIVE

## 版本 14.6

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_HEADING\_LINES、EI\_GET\_NARROWING\_BOTTOM、EI\_GET\_NARROWING\_TOP、EI\_SET\_HEADING\_LINES、EI\_SET\_NARROWING\_BOTTOM、EI\_SET\_NARROWING\_TOP
- 常數：FLAG\_FIND\_EXTRACT、FLAG\_FIND\_FILTER、FLAG\_FIND\_SEL\_ONLY

## 版本 14.4

- 函式：[Editor\_GetColor](macro/editor_getcolor)
- 結構：[GET\_COLOR\_INFO](structure/get_color_info)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_DISCARD\_UNDO、EI\_SET\_DISCARD\_UNDO

## 版本 14.1

- 常數：SMART\_COLOR\_BOOKMARK

## 版本 14.0

- 常數：FLAG\_FIND\_OUTPUT\_DISPLAY

## 版本 13.00

- 函式：[Editor\_GetMultiSel](macro/editor_getmultisel)
- 結構：[OUTLINE\_ARRAY\_INFO](structure/outline_array_info)、[SEL\_INFO](structure/sel_info)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_CMD\_LIST\_SIZE
- [事件](event/index)：EVENT\_UI\_CHANGED

## 版本 12.00

- [EE\_INFO 命令](message/ee_info)：EI\_GET\_RES\_DLL\_INSTANCE

## 版本 10.00

- 函式：[Editor\_GetWord](macro/editor_getword)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_ACTIVE\_DOC、EI\_GET\_LOC\_DLL\_INSTANCE、EI\_GET\_SYNC\_SESSION、EI\_SET\_ACTIVE\_DOC
- 常數：FLAG\_GET\_CRLF\_BYTE

## 版本 9.00

- 函式：[Editor\_ActivateTemp](macro/editor_activatetemp)、[Editor\_CloseTemp](macro/editor_closetemp)、[Editor\_EditTemp](macro/editor_edittemp)、[Editor\_GetAttr](macro/editor_getattr)、[Editor\_GetClip](macro/editor_getclip)、[Editor\_GetClipPos](macro/editor_getclippos)、[Editor\_GetOutputString](macro/editor_getoutputstring)、[Editor\_InsertClip](macro/editor_insertclip)、[Editor\_RemoveClip](macro/editor_removeclip)、[Editor\_RotateClip](macro/editor_rotateclip)、[Editor\_RunMacro](macro/editor_runmacro)、[Editor\_SaveTemp](macro/editor_savetemp)、[Editor\_SetClipPos](macro/editor_setclippos)
- 結構：[ATTR\_INFO](structure/attr_info)、[CLIP\_INFO](structure/clip_info)、[HISTORY\_INFO](structure/history_info)、[RUN\_MACRO\_INFO](structure/run_macro_info)、[TEMP\_INFO](structure/temp_info)
- [EE\_INFO 命令](message/ee_info)：EI\_COMBINE\_HISTORY、EI\_GET\_BAR\_BACK\_COLOR、EI\_GET\_BAR\_TEXT\_COLOR、EI\_GET\_RETURN\_TYPE
- [事件](event/index)：EVENT\_HISTORY、EVENT\_TEMP\_SAVING
- [傳送到外掛程式的訊息](plugin_message/index)：[EP\_DISABLE\_AUTO\_COMPLETE](plugin_message/ep_disable_auto_complete)

## 版本 8.00

- 函式：[Editor\_GetDroppedFile](macro/editor_getdroppedfile)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_LANGUAGE、EI\_USE\_INI
- [事件](event/index)：EVENT\_DROPPED、EVENT\_SAVING
- [傳送到外掛程式的訊息](plugin_message/index)：[EP\_USE\_DROPPED\_FILES](plugin_message/ep_use_dropped_files)

## 版本 7.00

- 函式：[Editor\_DocGetLines](macro/editor_docgetlines)、[Editor\_EnumHighlight](macro/editor_enumhighlight)、[Editor\_GetAccelArray](macro/editor_getaccelarray)、[Editor\_Help](macro/editor_help)、[Editor\_KeyboardProp](macro/editor_keyboardprop)、[Editor\_OutputDir](macro/editor_outputdir)、[Editor\_OutputString](macro/editor_outputstring)、[Editor\_QueryString](macro/editor_querystring)、[Editor\_RegQueryValue](macro/editor_regqueryvalue)、[Editor\_RegSetValue](macro/editor_regsetvalue)、[Editor\_ToolbarClose](macro/editor_toolbarclose)、[Editor\_ToolbarOpen](macro/editor_toolbaropen)、[Editor\_ToolbarShow](macro/editor_toolbarshow)
- 結構：[REG\_QUERY\_VALUE\_INFO](structure/reg_query_value_info)、[REG\_SET\_VALUE\_INFO](structure/reg_set_value_info)、[TOOLBAR\_INFO](structure/toolbar_info)
- [EE\_INFO 命令](message/ee_info)：EI\_GET\_CURRENT\_FOLDER、EI\_IS\_LARGE\_DOC
- [事件](event/index)：EVENT\_TOOLBAR\_CLOSED、EVENT\_TOOLBAR\_SHOW
- 常數：POS\_SCROLL\_ALWAYS

## 版本 6.00

- 函式：[Editor\_CustomBarClose](macro/editor_custombarclose)、[Editor\_CustomBarOpen](macro/editor_custombaropen)、[Editor\_EnumConfig](macro/editor_enumconfig)、[Editor\_FindRegex](macro/editor_findregex)、[Editor\_GetOutlineLevel](macro/editor_getoutlinelevel)、[Editor\_MatchRegex](macro/editor_matchregex)、[Editor\_SetOutlineLevel](macro/editor_setoutlinelevel)、[Editor\_ShowOutline](macro/editor_showoutline)
- 結構：[CUSTOM\_BAR\_CLOSE\_INFO](structure/custom_bar_close_info)、[CUSTOM\_BAR\_INFO](structure/custom_bar_info)、[FIND\_REGEX\_INFO](structure/find_regex_info)、[MATCH\_REGEX\_INFO](structure/match_regex_info)
- [事件](event/index)：EVENT\_CUSTOM\_BAR\_CLOSED、EVENT\_CUSTOM\_BAR\_CLOSING、EVENT\_IDLE
- [傳送到外掛程式的訊息](plugin_message/index)：[EP\_PRE\_TRANSLATE\_MSG](plugin_message/ep_pre_translate_msg)
