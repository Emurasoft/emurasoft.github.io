# バージョン別の新しい関数

このページでは、EmEditor の各バージョンでヘッダー ファイル `plugin.h` に追加された関数、構造体、定数を示します。プラグインでこれらを使用する場合は、そのバージョン以降の EmEditor が必要です。 {{win}}

EmEditor のバージョンを調べる方法については、[プラグインをほかの人と共有する (チュートリアル)](tutorial/share)を参照してください。このページにないものは、Version 6.00 以降のすべてのバージョンで利用できるか、それぞれのページまたは表の行に利用できるバージョンが書かれています。一覧の各関数には、似た名前の[メッセージ](message/index)もあります。新しいコマンドは、ここには含まれていません。[コマンド ID の一覧](cmdid/list)と[バージョン履歴](../history/index)を参照してください。

## バージョン 26.5

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_TOOLBAR\_ICON\_STYLE、EI\_GET\_TOOLBAR\_TEXT\_COLOR

## バージョン 26.4

- 構造体: [FAST\_VIEW\_DIFF\_PATH\_INFO](structure/fast_view_diff_path_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_FAST\_VIEW\_DIFF\_PATH

## バージョン 26.3

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_FAST\_VIEW

## バージョン 26.2

- 関数: [Editor\_GetTextW](macro/editor_gettextw) (26.2.7)

## バージョン 26.1

- 関数: [Editor\_GetSelLength](macro/editor_getsellength)
- 定数: SORT\_MOVE\_CURSOR

## バージョン 25.4

- 定数: FLAG\_FIND\_TRUNCATE、TEMP\_INFO\_NO\_ID (25.4.3)

## バージョン 25.3

- 定数: SORT\_SIMILARITY

## バージョン 25.1

- [EE\_INFO のコマンド](message/ee_info): EI\_BRING\_CUSTOM\_BAR\_TOP、EI\_RESET\_BOOKMARK
- [プラグインへのメッセージ](plugin_message/index): EPGI\_USE\_CUSTOM\_BAR
- 定数: REG\_QUERY\_DEFAULT (25.1.3)

## バージョン 25.0

- [EE\_INFO のコマンド](message/ee_info): EI\_IS\_CHATAI\_INSTALLED
- 定数: FLAG\_HTML\_TO\_MARKDOWN、FLAG\_HTML\_TO\_TEXT、FLAG\_MARKDOWN\_TO\_HTML、FLAG\_MARKDOWN\_TO\_TEXT

## バージョン 24.4

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_MARKDOWN\_PREVIEW、EI\_SET\_MARKDOWN\_PREVIEW
- 定数: FLAG\_FIND\_REGEX\_ONIGMO\_PERL

## バージョン 24.0

- 定数: FLAG\_INDENT、FLAG\_UNINDENT、FREQ\_TYPE\_EMAIL、FREQ\_TYPE\_URI

## バージョン 23.1

- 定数: INSERT\_STRING\_BSTR

## バージョン 23.0

- [EE\_INFO のコマンド](message/ee_info): EI\_OPEN\_WEB、EI\_SET\_WEB
- 定数: CSV\_PROMPT\_INVALID、CSV\_TRUNCATE\_UNFIT、SET\_COLUMN\_IGNORE\_INCONSISTENT

## バージョン 22.5

- 定数: FLAG\_DECODE\_MIME\_BASE64 (22.5.1)、SMART\_COLOR\_INDICATOR\_BOOKMARK\_HOVERED

## バージョン 22.3

- 定数: SORT\_DIGIT\_GROUPING

## バージョン 22.2

- 定数: COMPARE\_QUICK (22.2.1)、MACRO\_SYNC\_ONLY

## バージョン 22.1

- 関数: [Editor\_Convert](macro/editor_convert)、[Editor\_RearrangeColumns](macro/editor_rearrangecolumns)
- 構造体: [CONVERT\_INFO](structure/convert_info)、[REARRANGE\_COLUMNS\_INFO](structure/rearrange_columns_info)
- 定数: MACRO\_LANG\_V8、SORT\_COLUMNS、SPLIT\_DONT\_DISCARD\_EXTRA、STATUS\_FLAG\_ERASE\_SHORTLY (22.1.3)、STATUS\_FLAG\_ERROR (22.1.3)、STATUS\_FLAG\_MESSAGE (22.1.3)、STATUS\_FLAG\_NONE (22.1.3)、STATUS\_FLAG\_WARNING (22.1.3)

## バージョン 22.0

- 定数: CI\_GET\_CLIP\_TYPE、FLAG\_FIND\_FUZZY、JOIN\_FLAG\_FUZZY

## バージョン 21.9

- 関数: [Editor\_ExtractFrequent](macro/editor_extractfrequent)
- 構造体: [EXTRACT\_FREQUENT\_INFO](structure/extract_frequent_info)

## バージョン 21.8

- 関数: [Editor\_DocInfoEx](macro/editor_docinfoex)
- 構造体: [INFO\_EX\_DATA](structure/info_ex_data)
- [EE\_INFO のコマンド](message/ee_info): EI\_DOC\_TO\_INDEX\_REAL、EI\_GET\_CONFIG、EI\_GET\_TITLE、EI\_INDEX\_TO\_DOC\_REAL、EI\_SAVE\_FILE、EI\_SET\_CONFIG、EI\_SET\_TITLE
- 定数: COMPARE\_SPLIT\_VIEW\_ONLY、FLAG\_REAL\_DOC\_INDEX

## バージョン 21.7

- 定数: COMPARE\_SPLIT\_VERT、FLAG\_FIND\_MULTI、LFI\_DONT\_ADD\_RECENT

## バージョン 21.6

- [EE\_INFO のコマンド](message/ee_info): EI\_SET\_FILE\_NAMEW
- 定数: FLAG\_FIND\_LINK\_FILE

## バージョン 21.5

- 構造体: [SUM\_INFO](structure/sum_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_SUM
- 定数: SMART\_COLOR\_INVALID\_CHAR

## バージョン 21.4

- 関数: [Editor\_PivotTable](macro/editor_pivottable)、[Editor\_Unpivot](macro/editor_unpivot)
- 構造体: [PIVOT\_TABLE\_INFO](structure/pivot_table_info)、[UNPIVOT\_INFO](structure/unpivot_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_SPLIT
- 定数: FLAG\_CAPITALIZE\_L、FLAG\_DECODE\_BASE64、FLAG\_DECODE\_BASE64\_UTF8、FLAG\_ENCODE\_BASE64、FLAG\_ENCODE\_BASE64\_UTF8、FLAG\_MAKE\_LOWER\_L、FLAG\_MAKE\_UPPER\_L、FLAG\_TRIM\_LEFT、FLAG\_TRIM\_RIGHT

## バージョン 21.3

- 定数: FLAG\_DECODE\_HTML\_CHAR\_REF、FLAG\_DECODE\_PERCENT、FLAG\_DECODE\_PERCENT\_UTF8、FLAG\_DECODE\_UCN、FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF、FLAG\_ENCODE\_HTML\_CHAR\_REF、FLAG\_ENCODE\_PERCENT、FLAG\_ENCODE\_PERCENT\_UTF8、FLAG\_ENCODE\_UCN

## バージョン 21.0

- 定数: CI\_CLIP\_AVAILABLE、CI\_FLAG\_HTML、COLUMN\_DELETE、COLUMN\_SELECT、COLUMN\_SELECT\_NO\_HEADINGS

## バージョン 20.9

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_SYNC
- [プラグインへのメッセージ](plugin_message/index): [EP\_SYNC\_NOW](plugin_message/ep_sync_now)

## バージョン 20.8

- [EE\_INFO のコマンド](message/ee_info): EI\_ENABLE\_WM\_CHAR

## バージョン 20.7

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_HIDE\_QUOTES、EI\_GET\_VIEW\_FONT、EI\_SET\_HIDE\_QUOTES

## バージョン 20.6

- 関数: [Editor\_QueryStringEx](macro/editor_querystringex)
- 構造体: [QUERY\_STRING\_INFO](structure/query_string_info)、[STRING\_BUF](structure/string_buf)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_FILE\_NAME\_EX

## バージョン 20.5

- [EE\_INFO のコマンド](message/ee_info): EI\_INIT\_LISTVIEW、EI\_IS\_VERY\_DARK、EI\_WM\_CTLCOLOR、EI\_WM\_INITDIALOG、EI\_WM\_THEMECHANGED
- 定数: FLAG\_COL\_CONT

## バージョン 20.4

- 定数: FLAG\_FIND\_FILE\_AND\_MATCHED、FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED

## バージョン 20.2

- 関数: [Editor\_SetMultiSel](macro/editor_setmultisel)
- 定数: COLUMN\_SPLIT\_TO\_NONE

## バージョン 20.1

- 構造体: [CELL\_LOGICAL\_INFO](structure/cell_logical_info)、[FILE\_POS\_INFO](structure/file_pos_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_CELL\_TO\_LOGICAL、EI\_FILE\_POS\_TO\_LOGICAL、EI\_LOGICAL\_TO\_CELL、EI\_LOGICAL\_TO\_FILE\_POS
- 定数: CI\_MOVE\_CLIP、FLAG\_FILTER\_BEGIN、FLAG\_FILTER\_END

## バージョン 20.0

- 関数: [Editor\_BatchFindInFiles](macro/editor_batchfindinfiles)、[Editor\_BatchReplaceInFiles](macro/editor_batchreplaceinfiles)
- 構造体: [BATCH\_GREP\_INFO](structure/batch_grep_info)
- 定数: JOIN\_FLAG\_CONTAIN、JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH、JOIN\_FLAG\_MATCH\_SPLIT\_ONE、JOIN\_FLAG\_START\_WITH、JOIN\_FLAG\_SWAP、SORT\_REMOVE\_EMPTY

## バージョン 19.9

- 関数: [Editor\_BatchFindReplace](macro/editor_batchfindreplace)、[Editor\_SplitColumn](macro/editor_splitcolumn)
- 構造体: [BATCH\_INFO](structure/batch_info)、[SPLIT\_COLUMN\_INFO](structure/split_column_info)

## バージョン 19.8

- 関数: [Editor\_ConvertCsv](macro/editor_convertcsv)
- 構造体: [CONVERT\_CSV\_INFO](structure/convert_csv_info)
- 定数: FLAG\_FIND\_OUTPUT\_ENCODING、FLAG\_NORM\_FORM\_C、FLAG\_NORM\_FORM\_D、FLAG\_NORM\_FORM\_KC、FLAG\_NORM\_FORM\_KD、SORT\_GROUP\_IDENTICAL

## バージョン 19.7

- 関数: [Editor\_EditColumn](macro/editor_editcolumn)
- 構造体: [EDIT\_COLUMN\_INFO](structure/edit_column_info)

## バージョン 19.5

- 定数: FLAG\_FIND\_COUNT\_FREQUENCY

## バージョン 19.1

- 関数: [Editor\_GetUnicodeName](macro/editor_getunicodename)、[Editor\_Numbering](macro/editor_numbering)
- 構造体: [NUMBERING\_INFO](structure/numbering_info)、[UNICODE\_NAME\_INFO](structure/unicode_name_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_CHAR\_TYPE
- 定数: FLAG\_CONVERT\_CUSTOM、FLAG\_RIGHT\_DOUBLE\_QUOTATION、FLAG\_RIGHT\_SINGLE\_QUOTATION

## バージョン 19.0

- 定数: MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY、SORT\_INSPECT\_NOT\_SEL\_ONLY、SORT\_REVERSE

## バージョン 18.9

- 定数: SORT\_IPV4、SORT\_IPV6

## バージョン 18.8

- 定数: FLAG\_JAPANESE\_YEN、FLAG\_KOREAN\_WON

## バージョン 17.8

- 定数: SMART\_COLOR\_OPEN\_FILTER

## バージョン 17.7

- 関数: [Editor\_Compare](macro/editor_compare)
- 構造体: [COMPARE\_INFO](structure/compare_info)

## バージョン 17.6

- 定数: MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS、SORT\_UNQUOTE\_CELLS

## バージョン 17.5

- 関数: [Editor\_AutoFill](macro/editor_autofill)
- 構造体: [AUTOFILL\_INFO](structure/autofill_info)

## バージョン 17.4

- 定数: FLAG\_FIND\_BOL、FLAG\_FIND\_EOL、FLAG\_FIND\_LOOKAROUND

## バージョン 17.2

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_CLIENT\_RECT\_NO\_BARS、EI\_VALIDATE\_CSV

## バージョン 17.0

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_REGISTERED\_NAME

## バージョン 16.9

- 関数: [Editor\_GetActiveString](macro/editor_getactivestring)、[Editor\_ShowTip](macro/editor_showtip)
- 構造体: [ACTIVE\_STRING\_INFO](structure/active_string_info)、[TIP\_INFO](structure/tip_info)

## バージョン 16.8

- 関数: [Editor\_GetColumn](macro/editor_getcolumn)

## バージョン 16.7

- 関数: [Editor\_SetCell](macro/editor_setcell)、[Editor\_SetColumn](macro/editor_setcolumn)
- 構造体: [COLUMN\_STRUCT](structure/column_struct)

## バージョン 16.4

- 関数: [Editor\_ManageDuplicates](macro/editor_manageduplicates)、[Editor\_Sort](macro/editor_sort)
- 構造体: [COLUMN\_INFO](structure/column_info)、[MANAGE\_DUPLICATES\_INFO](structure/manage_duplicates_info)、[SORT\_INFO](structure/sort_info)

## バージョン 16.3

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_DPI\_OPTIONS、EI\_SET\_DPI\_OPTIONS

## バージョン 16.0

- 関数: [Editor\_GetFilter](macro/editor_getfilter)
- 構造体: [FILTER\_INFO\_EX](structure/filter_info_ex)

## バージョン 15.8

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_CELL\_MODE、EI\_SET\_CELL\_MODE

## バージョン 15.7

- 関数: [Editor\_FindInFiles](macro/editor_findinfiles)、[Editor\_FindReplace](macro/editor_findreplace)、[Editor\_ReplaceInFiles](macro/editor_replaceinfiles)
- 構造体: [FIND\_REGEX\_INFO\_EX](structure/find_regex_info_ex)、[FIND\_REPLACE\_INFO](structure/find_replace_info)、[GREP\_INFO\_EX](structure/grep_info_ex)、[MATCH\_REGEX\_INFO\_EX](structure/match_regex_info_ex)

## バージョン 15.5

- 関数: [Editor\_ExecPlugin](macro/editor_execplugin)
- 構造体: [EXEC\_PLUGIN\_INFO](structure/exec_plugin_info)
- [プラグインへのメッセージ](plugin_message/index): [EP\_USER\_MSG](plugin_message/ep_user_msg)

## バージョン 15.4

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_PRINT\_PAGES

## バージョン 15.2

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_CSV

## バージョン 15.0

- 定数: FLAG\_FIND\_LOGICAL\_OR

## バージョン 14.8

- 関数: [Editor\_Join](macro/editor_join)
- 構造体: [JOIN\_INFO](structure/join_info)
- 定数: FLAG\_FIND\_REMOVE\_LAST

## バージョン 14.7

- 関数: [Editor\_Filter](macro/editor_filter)、[Editor\_GetCell](macro/editor_getcell)
- 構造体: [FILTER\_INFO](structure/filter_info)、[GET\_CELL\_INFO](structure/get_cell_info)
- 定数: FLAG\_FIND\_NEGATIVE

## バージョン 14.6

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_HEADING\_LINES、EI\_GET\_NARROWING\_BOTTOM、EI\_GET\_NARROWING\_TOP、EI\_SET\_HEADING\_LINES、EI\_SET\_NARROWING\_BOTTOM、EI\_SET\_NARROWING\_TOP
- 定数: FLAG\_FIND\_EXTRACT、FLAG\_FIND\_FILTER、FLAG\_FIND\_SEL\_ONLY

## バージョン 14.4

- 関数: [Editor\_GetColor](macro/editor_getcolor)
- 構造体: [GET\_COLOR\_INFO](structure/get_color_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_DISCARD\_UNDO、EI\_SET\_DISCARD\_UNDO

## バージョン 14.1

- 定数: SMART\_COLOR\_BOOKMARK

## バージョン 14.0

- 定数: FLAG\_FIND\_OUTPUT\_DISPLAY

## バージョン 13.00

- 関数: [Editor\_GetMultiSel](macro/editor_getmultisel)
- 構造体: [OUTLINE\_ARRAY\_INFO](structure/outline_array_info)、[SEL\_INFO](structure/sel_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_CMD\_LIST\_SIZE
- [イベント](event/index): EVENT\_UI\_CHANGED

## バージョン 12.00

- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_RES\_DLL\_INSTANCE

## バージョン 10.00

- 関数: [Editor\_GetWord](macro/editor_getword)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_ACTIVE\_DOC、EI\_GET\_LOC\_DLL\_INSTANCE、EI\_GET\_SYNC\_SESSION、EI\_SET\_ACTIVE\_DOC
- 定数: FLAG\_GET\_CRLF\_BYTE

## バージョン 9.00

- 関数: [Editor\_ActivateTemp](macro/editor_activatetemp)、[Editor\_CloseTemp](macro/editor_closetemp)、[Editor\_EditTemp](macro/editor_edittemp)、[Editor\_GetAttr](macro/editor_getattr)、[Editor\_GetClip](macro/editor_getclip)、[Editor\_GetClipPos](macro/editor_getclippos)、[Editor\_GetOutputString](macro/editor_getoutputstring)、[Editor\_InsertClip](macro/editor_insertclip)、[Editor\_RemoveClip](macro/editor_removeclip)、[Editor\_RotateClip](macro/editor_rotateclip)、[Editor\_RunMacro](macro/editor_runmacro)、[Editor\_SaveTemp](macro/editor_savetemp)、[Editor\_SetClipPos](macro/editor_setclippos)
- 構造体: [ATTR\_INFO](structure/attr_info)、[CLIP\_INFO](structure/clip_info)、[HISTORY\_INFO](structure/history_info)、[RUN\_MACRO\_INFO](structure/run_macro_info)、[TEMP\_INFO](structure/temp_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_COMBINE\_HISTORY、EI\_GET\_BAR\_BACK\_COLOR、EI\_GET\_BAR\_TEXT\_COLOR、EI\_GET\_RETURN\_TYPE
- [イベント](event/index): EVENT\_HISTORY、EVENT\_TEMP\_SAVING
- [プラグインへのメッセージ](plugin_message/index): [EP\_DISABLE\_AUTO\_COMPLETE](plugin_message/ep_disable_auto_complete)

## バージョン 8.00

- 関数: [Editor\_GetDroppedFile](macro/editor_getdroppedfile)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_LANGUAGE、EI\_USE\_INI
- [イベント](event/index): EVENT\_DROPPED、EVENT\_SAVING
- [プラグインへのメッセージ](plugin_message/index): [EP\_USE\_DROPPED\_FILES](plugin_message/ep_use_dropped_files)

## バージョン 7.00

- 関数: [Editor\_DocGetLines](macro/editor_docgetlines)、[Editor\_EnumHighlight](macro/editor_enumhighlight)、[Editor\_GetAccelArray](macro/editor_getaccelarray)、[Editor\_Help](macro/editor_help)、[Editor\_KeyboardProp](macro/editor_keyboardprop)、[Editor\_OutputDir](macro/editor_outputdir)、[Editor\_OutputString](macro/editor_outputstring)、[Editor\_QueryString](macro/editor_querystring)、[Editor\_RegQueryValue](macro/editor_regqueryvalue)、[Editor\_RegSetValue](macro/editor_regsetvalue)、[Editor\_ToolbarClose](macro/editor_toolbarclose)、[Editor\_ToolbarOpen](macro/editor_toolbaropen)、[Editor\_ToolbarShow](macro/editor_toolbarshow)
- 構造体: [REG\_QUERY\_VALUE\_INFO](structure/reg_query_value_info)、[REG\_SET\_VALUE\_INFO](structure/reg_set_value_info)、[TOOLBAR\_INFO](structure/toolbar_info)
- [EE\_INFO のコマンド](message/ee_info): EI\_GET\_CURRENT\_FOLDER、EI\_IS\_LARGE\_DOC
- [イベント](event/index): EVENT\_TOOLBAR\_CLOSED、EVENT\_TOOLBAR\_SHOW
- 定数: POS\_SCROLL\_ALWAYS

## バージョン 6.00

- 関数: [Editor\_CustomBarClose](macro/editor_custombarclose)、[Editor\_CustomBarOpen](macro/editor_custombaropen)、[Editor\_EnumConfig](macro/editor_enumconfig)、[Editor\_FindRegex](macro/editor_findregex)、[Editor\_GetOutlineLevel](macro/editor_getoutlinelevel)、[Editor\_MatchRegex](macro/editor_matchregex)、[Editor\_SetOutlineLevel](macro/editor_setoutlinelevel)、[Editor\_ShowOutline](macro/editor_showoutline)
- 構造体: [CUSTOM\_BAR\_CLOSE\_INFO](structure/custom_bar_close_info)、[CUSTOM\_BAR\_INFO](structure/custom_bar_info)、[FIND\_REGEX\_INFO](structure/find_regex_info)、[MATCH\_REGEX\_INFO](structure/match_regex_info)
- [イベント](event/index): EVENT\_CUSTOM\_BAR\_CLOSED、EVENT\_CUSTOM\_BAR\_CLOSING、EVENT\_IDLE
- [プラグインへのメッセージ](plugin_message/index): [EP\_PRE\_TRANSLATE\_MSG](plugin_message/ep_pre_translate_msg)
