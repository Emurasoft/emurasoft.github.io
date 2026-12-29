# Structures

For examples, see the pages of the [inline functions](../macro/index) that use the structures. Set all members to 0 before you use a structure, and set `cbSize` if it has this member.

| Structure | Description |
| --- | --- |
| [ACTIVE\_STRING\_INFO](active_string_info) | Used by [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) message. |
| [ATTR\_INFO](attr_info) | Used by [EE\_GET\_ATTR](../message/ee_get_attr) message. |
| [AUTOFILL\_INFO](autofill_info) | Used by [EE\_AUTOFILL](../message/ee_autofill) message. |
| [BATCH\_GREP\_INFO](batch_grep_info) | Used by [Editor\_BatchFindInFiles](../macro/editor_batchfindinfiles) and [Editor\_BatchReplaceInFiles](../macro/editor_batchreplaceinfiles) inline functions ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) and [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) messages). |
| [BATCH\_INFO](batch_info) | Used by [EE\_FIND\_REPLACE](../message/ee_find_replace) message. |
| [CELL\_LOGICAL\_INFO](cell_logical_info) | Used by [EE\_INFO](../message/ee_info) message. |
| [CLIP\_INFO](clip_info) | Used by [EE\_CLIP\_HISTORY](../message/ee_clip_history) message. |
| [COLUMN\_INFO](column_info) | Used by the [SORT\_INFO structure](sort_info). |
| [COLUMN\_STRUCT](column_struct) | Used by [Editor\_GetColumn](../macro/editor_getcolumn) and [Editor\_SetColumn](../macro/editor_setcolumn) inline functions ( [EE\_GET\_COLUMN](../message/ee_get_column) and [EE\_SET\_COLUMN](../message/ee_set_column) messages). |
| [COMPARE\_INFO](compare_info) | Used by [EE\_COMPARE](../message/ee_compare) message. |
| [CONVERT\_CSV\_INFO](convert_csv_info) | Used by [EE\_CONVERT\_CSV](../message/ee_convert_csv) message. |
| [CONVERT\_INFO](convert_info) | Used by [EE\_CONVERT\_EX](../message/ee_convert_ex) message. |
| [CCustomizeInfo](customize_info) | Contains the properties of a configuration. See [Settings of EmEditor (Tutorial)](../tutorial/editor_settings). |
| [CUSTOM\_BAR\_CLOSE\_INFO](custom_bar_close_info) | Used by [EVENT\_CUSTOM\_BAR\_CLOSED](../event/index) event. |
| [CUSTOM\_BAR\_INFO](custom_bar_info) | Used by [Editor\_CustomBarOpen](../macro/editor_custombaropen) inline function ( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) message). |
| [EDIT\_COLUMN\_INFO](edit_column_info) | Used by [EE\_EDIT\_COLUMN](../message/ee_edit_column) message. |
| [EXEC\_PLUGIN\_INFO](exec_plugin_info) | Used by [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) message. |
| [EXTRACT\_FREQUENT\_INFO](extract_frequent_info) | Used by [EE\_EXTRACT\_FREQUENT](../message/ee_extract_frequent) message. |
| [FAST\_VIEW\_DIFF\_PATH\_INFO](fast_view_diff_path_info) | Used by [EE\_INFO](../message/ee_info) message. |
| [FILE\_POS\_INFO](file_pos_info) | Used by [EE\_INFO](../message/ee_info) message. |
| [FILTER\_INFO](filter_info) | Used by [EE\_FILTER](../message/ee_filter) message. |
| [FILTER\_INFO\_EX](filter_info_ex) | Used by [EE\_FILTER](../message/ee_filter) and [EE\_GET\_FILTER](../message/ee_get_filter) messages. |
| [FIND\_REGEX\_INFO](find_regex_info) | Used by [Editor\_FindRegex](../macro/editor_findregex) inline function ( [EE\_FIND\_REGEX](../message/ee_find_regex) message). |
| [FIND\_REGEX\_INFO\_EX](find_regex_info_ex) | Used by [Editor\_FindRegex](../macro/editor_findregex) inline function ( [EE\_FIND\_REGEX](../message/ee_find_regex) message). |
| [FIND\_REPLACE\_INFO](find_replace_info) | Used by [EE\_FIND\_REPLACE message](../message/ee_find_replace). |
| [GET\_CELL\_INFO](get_cell_info) | Used by [Editor\_GetCell](../macro/editor_getcell) and [Editor\_SetCell](../macro/editor_setcell) inline functions ( [EE\_GET\_CELL](../message/ee_get_cell) and [EE\_SET\_CELL](../message/ee_set_cell) messages). |
| [GET\_COLOR\_INFO](get_color_info) | Used by [EE\_GET\_COLOR](../message/ee_get_color) message. |
| [GET\_LINE\_INFO](get_line_info) | Used by [Editor\_GetLineA](../macro/editor_getlinea) and [Editor\_GetLineW](../macro/editor_getlinew) inline functions ( [EE\_GET\_LINEA](../message/ee_get_linea) and [EE\_GET\_LINEW](../message/ee_get_linew) messages). |
| [GREP\_INFOA](grep_infoa) | Used by [Editor\_FindInFilesA](../macro/editor_findinfilesa) inline function, and [Editor\_ReplaceInFilesA](../macro/editor_replaceinfilesa) inline function ( [EE\_FIND\_IN\_FILESA](../message/ee_find_in_filesa) message, and [EE\_REPLACE\_IN\_FILESA](../message/ee_replace_in_filesa) message). |
| [GREP\_INFOW](grep_infow) | Used by [Editor\_FindInFilesW](../macro/editor_findinfilesw) inline function, and [Editor\_ReplaceInFilesW](../macro/editor_replaceinfilesw) inline function ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) message, and [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) message). |
| [GREP\_INFO\_EX](grep_info_ex) | Used by [Editor\_FindInFiles](../macro/editor_findinfiles) inline function, and [Editor\_ReplaceInFiles](../macro/editor_replaceinfiles) inline function ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) message, and [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) message). |
| [HISTORY\_INFO](history_info) | Used by [EVENT\_HISTORY](../event/index) event. |
| [INFO\_EX\_DATA](info_ex_data) | Used by [EE\_INFO\_EX message](../message/ee_info_ex). |
| [JOIN\_INFO](join_info) | Used by [EE\_JOIN](../message/ee_join) message. |
| [LOAD\_FILE\_INFO\_EX](load_file_info) | Used by [Editor\_LoadFileA](../macro/editor_loadfilea), [Editor\_LoadFileW](../macro/editor_loadfilew), [Editor\_InsertFileA](../macro/editor_insertfilea), and [Editor\_InsertFileW](../macro/editor_insertfilew) inline functions ( [EE\_LOAD\_FILEA](../message/ee_load_filea), [EE\_LOAD\_FILEW](../message/ee_load_filew), [EE\_INSERT\_FILEA](../message/ee_insert_filea), and [EE\_INSERT\_FILEW](../message/ee_insert_filew) messages). |
| [MANAGE\_DUPLICATES\_INFO](manage_duplicates_info) | Used by [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) message. |
| [MATCH\_REGEX\_INFO](match_regex_info) | Used by [Editor\_MatchRegex](../macro/editor_matchregex) inline function ( [EE\_MATCH\_REGEX](../message/ee_match_regex) message). |
| [MATCH\_REGEX\_INFO\_EX](match_regex_info_ex) | Used by [Editor\_MatchRegex](../macro/editor_matchregex) inline function ( [EE\_MATCH\_REGEX](../message/ee_match_regex) message). |
| [NUMBERING\_INFO](numbering_info) | Used by [EE\_NUMBERING message](../message/ee_numbering). |
| [OUTLINE\_ARRAY\_INFO](outline_array_info) | Used by [Editor\_SetOutlineArray](../macro/editor_setoutlinearray) inline function ( [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) message). |
| [PIVOT\_TABLE\_INFO](pivot_table_info) | Used by [EE\_PIVOT\_TABLE](../message/ee_pivot_table) message. |
| [POINT\_PTR](point_ptr) | Used to specify a point position. In 32-bit plug-ins, POINT\_PTR is the same as the POINT structure. In 64-bit plug-ins, each field is extended to the 64-bit integer from the 32-bit integer. |
| [PROCESS\_INFO](process_info) | Used by [Editor\_OutputProcess](../macro/editor_outputprocess) inline function ( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) message). |
| [QUERY\_STRING\_INFO](query_string_info) | Used by [EE\_QUERY\_STRING\_EX](../message/ee_query_string_ex) message. |
| [REARRANGE\_COLUMNS\_INFO](rearrange_columns_info) | Used by [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) message. |
| [REG\_QUERY\_VALUE\_INFO](reg_query_value_info) | Used by [EE\_REG\_QUERY\_VALUE](../message/ee_reg_query_value) message. |
| [REG\_SET\_VALUE\_INFO](reg_set_value_info) | Used by [EE\_REG\_SET\_VALUE](../message/ee_reg_set_value) message. |
| [RUN\_MACRO\_INFO](run_macro_info) | Used by [EE\_RUN\_MACRO](../message/ee_run_macro) message. |
| [SEL\_INFO](sel_info) | Used by [Editor\_GetMultiSel](../macro/editor_getmultisel) and [Editor\_SetMultiSel](../macro/editor_setmultisel) inline functions ( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) and [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) messages). |
| [SIZE\_PTR](size_ptr) | Used to specify a size. In 32-bit plug-ins, SIZE\_PTR is the same as the SIZE structure. In 64-bit plug-ins, each field is extended to the 64-bit integer from the 32-bit integer. |
| [SORT\_INFO](sort_info) | Used by [EE\_SORT](../message/ee_sort) message. |
| [SPLIT\_COLUMN\_INFO](split_column_info) | Used by [EE\_SPLIT\_COLUMN](../message/ee_split_column) message. |
| [STRING\_BUF](string_buf) | Used by [EE\_INFO](../message/ee_info) message. |
| [SUM\_INFO](sum_info) | Used by [EE\_INFO](../message/ee_info) message. |
| [TEMP\_INFO](temp_info) | Used by [EE\_EDIT\_TEMP](../message/ee_edit_temp) message and [EVENT\_TEMP\_SAVING](../event/index) event. |
| [TIP\_INFO](tip_info) | Used by [EE\_SHOW\_TIP](../message/ee_show_tip) message. |
| [TOOLBAR\_INFO](toolbar_info) | Used by [Editor\_ToolbarOpen](../macro/editor_toolbaropen) inline function ( [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) message) and events related to custom toolbars. |
| [UNICODE\_NAME\_INFO](unicode_name_info) | Used by [EE\_GET\_UNICODE\_NAME message](../message/ee_get_unicode_name). |
| [UNPIVOT\_INFO](unpivot_info) | Used by [EE\_UNPIVOT](../message/ee_unpivot) message. |

```{toctree}
:maxdepth: 1
:hidden:
active_string_info
attr_info
autofill_info
batch_grep_info
batch_info
cell_logical_info
clip_info
column_info
column_struct
compare_info
convert_csv_info
convert_info
custom_bar_close_info
custom_bar_info
edit_column_info
exec_plugin_info
extract_frequent_info
fast_view_diff_path_info
file_pos_info
filter_info
filter_info_ex
find_regex_info
find_regex_info_ex
find_replace_info
get_cell_info
get_color_info
get_line_info
grep_infoa
grep_infow
grep_info_ex
history_info
info_ex_data
join_info
load_file_info
manage_duplicates_info
match_regex_info
match_regex_info_ex
numbering_info
outline_array_info
pivot_table_info
point_ptr
process_info
query_string_info
rearrange_columns_info
reg_query_value_info
reg_set_value_info
run_macro_info
sel_info
size_ptr
sort_info
split_column_info
string_buf
sum_info
temp_info
tip_info
toolbar_info
unicode_name_info
unpivot_info
```
