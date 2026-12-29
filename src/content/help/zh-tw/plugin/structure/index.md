# 結構

如需範例，請參閱使用這些結構的[內嵌函式](../macro/index)頁面。使用結構之前，請將所有成員設定為 0；如果結構有 `cbSize` 成員，也請設定該成員。

| 結構 | 說明 |
| --- | --- |
| [ACTIVE\_STRING\_INFO](active_string_info) | 用於 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 訊息。 |
| [ATTR\_INFO](attr_info) | 用於 [EE\_GET\_ATTR](../message/ee_get_attr) 訊息。 |
| [AUTOFILL\_INFO](autofill_info) | 用於 [EE\_AUTOFILL](../message/ee_autofill) 訊息。 |
| [BATCH\_GREP\_INFO](batch_grep_info) | 用於 [Editor\_BatchFindInFiles](../macro/editor_batchfindinfiles) 和 [Editor\_BatchReplaceInFiles](../macro/editor_batchreplaceinfiles) 內嵌函式 ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 和 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 訊息) 。 |
| [BATCH\_INFO](batch_info) | 用於 [EE\_FIND\_REPLACE](../message/ee_find_replace) 訊息。 |
| [CELL\_LOGICAL\_INFO](cell_logical_info) | 用於 [EE\_INFO](../message/ee_info) 訊息。 |
| [CLIP\_INFO](clip_info) | 用於 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 訊息。 |
| [COLUMN\_INFO](column_info) | 用於 [SORT\_INFO](sort_info) 結構。 |
| [COLUMN\_STRUCT](column_struct) | 用於 [Editor\_GetColumn](../macro/editor_getcolumn) 和 [Editor\_SetColumn](../macro/editor_setcolumn) 內嵌函式 ( [EE\_GET\_COLUMN](../message/ee_get_column) 和 [EE\_SET\_COLUMN](../message/ee_set_column) 訊息) 中。 |
| [COMPARE\_INFO](compare_info) | 用於 [EE\_COMPARE](../message/ee_compare) 訊息。 |
| [CONVERT\_CSV\_INFO](convert_csv_info) | 用於 [EE\_CONVERT\_CSV](../message/ee_convert_csv) 訊息。 |
| [CONVERT\_INFO](convert_info) | 用於 [EE\_CONVERT\_EX](../message/ee_convert_ex) 訊息。 |
| [CCustomizeInfo](customize_info) | 包含組態的屬性。請參閱[EmEditor 的設定 (教學)](../tutorial/editor_settings)。 |
| [CUSTOM\_BAR\_CLOSE\_INFO](custom_bar_close_info) | 用於 [EVENT\_CUSTOM\_BAR\_CLOSED 事件](../event/index) 中。 |
| [CUSTOM\_BAR\_INFO](custom_bar_info) | 用於 [Editor\_CustomBarOpen](../macro/editor_custombaropen) 內嵌函式 ( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 訊息) 中。 |
| [EDIT\_COLUMN\_INFO](edit_column_info) | 用於 [EE\_EDIT\_COLUMN](../message/ee_edit_column) 訊息。 |
| [EXEC\_PLUGIN\_INFO](exec_plugin_info) | 用於 [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) 訊息。 |
| [EXTRACT\_FREQUENT\_INFO](extract_frequent_info) | 用於 [EE\_EXTRACT\_FREQUENT](../message/ee_extract_frequent) 訊息。 |
| [FAST\_VIEW\_DIFF\_PATH\_INFO](fast_view_diff_path_info) | 用於 [EE\_INFO](../message/ee_info) 訊息。 |
| [FILE\_POS\_INFO](file_pos_info) | 用於 [EE\_INFO](../message/ee_info) 訊息。 |
| [FILTER\_INFO](filter_info) | 用於 [EE\_FILTER](../message/ee_filter) 訊息。 |
| [FILTER\_INFO\_EX](filter_info_ex) | 用於 [EE\_FILTER](../message/ee_filter) 和 [EE\_GET\_FILTER](../message/ee_get_filter) 訊息。 |
| [FIND\_REGEX\_INFO](find_regex_info) | 用於 [Editor\_FindRegex 內嵌函式](../macro/editor_findregex) ( [EE\_FIND\_REGEX 訊息](../message/ee_find_regex)) 中。 |
| [FIND\_REGEX\_INFO\_EX](find_regex_info_ex) | 用於 [Editor\_FindRegex](../macro/editor_findregex) 內嵌函式 ( [EE\_FIND\_REGEX](../message/ee_find_regex) 訊息) 中。 |
| [FIND\_REPLACE\_INFO](find_replace_info) | 用於 [EE\_FIND\_REPLACE 訊息](../message/ee_find_replace) 中。 |
| [GET\_CELL\_INFO](get_cell_info) | 用於 [Editor\_GetCell](../macro/editor_getcell) 和 [Editor\_SetCell](../macro/editor_setcell) 內嵌函式 ( [EE\_GET\_CELL](../message/ee_get_cell) 和 [EE\_SET\_CELL](../message/ee_set_cell) 訊息) 中。 |
| [GET\_COLOR\_INFO](get_color_info) | 用於 [EE\_GET\_COLOR](../message/ee_get_color) 訊息。 |
| [GET\_LINE\_INFO](get_line_info) | 用於 [Editor\_GetLineA](../macro/editor_getlinea) 和 [Editor\_GetLineW](../macro/editor_getlinew) 內嵌函式 ( [EE\_GET\_LINEA](../message/ee_get_linea) 和 [EE\_GET\_LINEW](../message/ee_get_linew) 訊息) 中。 |
| [GREP\_INFOA](grep_infoa) | 用於 [Editor\_FindInFilesA 內嵌函式](../macro/editor_findinfilesa)， [Editor\_ReplaceInFilesA 內嵌函式](../macro/editor_replaceinfilesa) ( [EE\_FIND\_IN\_FILESA 訊息](../message/ee_find_in_filesa)， [EE\_REPLACE\_IN\_FILESA 訊息](../message/ee_replace_in_filesa)) 中。 |
| [GREP\_INFOW](grep_infow) | 用於 [Editor\_FindInFilesW 內嵌函式](../macro/editor_findinfilesw)， [Editor\_ReplaceInFilesW 內嵌函式](../macro/editor_replaceinfilesw) ( [EE\_FIND\_IN\_FILESW 訊息](../message/ee_find_in_filesw)， [EE\_REPLACE\_IN\_FILESW 訊息](../message/ee_replace_in_filesw)) 中。 |
| [GREP\_INFO\_EX](grep_info_ex) | 用於 [Editor\_FindInFiles](../macro/editor_findinfiles) 內嵌函式，還有 [Editor\_ReplaceInFiles](../macro/editor_replaceinfiles) 內嵌函式 ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 訊息和 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 訊息) 中。 |
| [HISTORY\_INFO](history_info) | 用於 [EVENT\_HISTORY 事件](../event/index) 中。 |
| [INFO\_EX\_DATA](info_ex_data) | 用於 [EE\_INFO\_EX 訊息](../message/ee_info_ex)。 |
| [JOIN\_INFO](join_info) | 用於 [EE\_JOIN](../message/ee_join) 訊息。 |
| [LOAD\_FILE\_INFO\_EX](load_file_info) | 用於 [Editor\_LoadFileA](../macro/editor_loadfilea)、 [Editor\_LoadFileW](../macro/editor_loadfilew)、 [Editor\_InsertFileA](../macro/editor_insertfilea) 和 [Editor\_InsertFileW](../macro/editor_insertfilew) 內嵌函式 ( [EE\_LOAD\_FILEA](../message/ee_load_filea)、 [EE\_LOAD\_FILEW](../message/ee_load_filew)、 [EE\_INSERT\_FILEA](../message/ee_insert_filea) 和 [EE\_INSERT\_FILEW](../message/ee_insert_filew) 訊息) 中。 |
| [MANAGE\_DUPLICATES\_INFO](manage_duplicates_info) | 用於 [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) 訊息。 |
| [MATCH\_REGEX\_INFO](match_regex_info) | 用於 [Editor\_MatchRegex 內嵌函式](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX 訊息](../message/ee_match_regex)) 中。 |
| [MATCH\_REGEX\_INFO\_EX](match_regex_info_ex) | 用於 [Editor\_MatchRegex](../macro/editor_matchregex) 內嵌函式 ( [EE\_MATCH\_REGEX](../message/ee_match_regex) 訊息) 中。 |
| [NUMBERING\_INFO](numbering_info) | 用於 [EE\_NUMBERING 訊息](../message/ee_numbering)。 |
| [OUTLINE\_ARRAY\_INFO](outline_array_info) | 用於 [Editor\_SetOutlineArray](../macro/editor_setoutlinearray) 內嵌函式 ( [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 訊息) 中。 |
| [PIVOT\_TABLE\_INFO](pivot_table_info) | 用於 [EE\_PIVOT\_TABLE](../message/ee_pivot_table) 訊息中。 |
| [POINT\_PTR](point_ptr) | 用來指定一個點的位置。在 32 位元的外掛程式中，POINT\_PTR 與 POINT 結構相同。在 64 位元外掛程式中，每一個欄位從 32 位元整數被延伸到 64 位元整數。 |
| [PROCESS\_INFO](process_info) | 用於 [Editor\_OutputProcess](../macro/editor_outputprocess) 內嵌函式 ( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 訊息) 中。 |
| [QUERY\_STRING\_INFO](query_string_info) | 用於 [EE\_QUERY\_STRING\_EX 訊息](../message/ee_query_string_ex) 中。 |
| [REARRANGE\_COLUMNS\_INFO](rearrange_columns_info) | 用於 [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 訊息中。 |
| [REG\_QUERY\_VALUE\_INFO](reg_query_value_info) | 用於 [EE\_REG\_QUERY\_VALUE 訊息](../message/ee_reg_query_value) 中。 |
| [REG\_SET\_VALUE\_INFO](reg_set_value_info) | 用於 [EE\_REG\_SET\_VALUE 訊息](../message/ee_reg_set_value) 中。 |
| [RUN\_MACRO\_INFO](run_macro_info) | 用於 [EE\_RUN\_MACRO](../message/ee_run_macro) 訊息。 |
| [SEL\_INFO](sel_info) | 用於 [Editor\_GetMultiSel](../macro/editor_getmultisel) 和 [Editor\_SetMultiSel](../macro/editor_setmultisel) 內嵌函式 ( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 和 [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 訊息) 中。 |
| [SIZE\_PTR](size_ptr) | 用來指定一個大小。在 32 位元外掛程式中，SIZE\_PTR 與 SIZE 結構相同。在 64 位元外掛程式中，每一個欄位都從 32 位元整數被延伸到 64 位元整數。 |
| [SORT\_INFO](sort_info) | 用於 [EE\_SORT](../message/ee_sort) 訊息。 |
| [SPLIT\_COLUMN\_INFO](split_column_info) | 用於 [EE\_SPLIT\_COLUMN](../message/ee_split_column) 訊息。 |
| [STRING\_BUF](string_buf) | 用於 [EE\_INFO](../message/ee_info) 訊息。 |
| [SUM\_INFO](sum_info) | 用於 [EE\_INFO](../message/ee_info) 訊息。 |
| [TEMP\_INFO](temp_info) | 用於 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息以及 [EVENT\_TEMP\_SAVING 事件](../event/index) 中。 |
| [TIP\_INFO](tip_info) | 用於 [EE\_SHOW\_TIP](../message/ee_show_tip) 訊息。 |
| [TOOLBAR\_INFO](toolbar_info) | 用於 [Editor\_ToolbarOpen 內嵌函式](../macro/editor_toolbaropen) ( [EE\_TOOLBAR\_OPEN 訊息](../message/ee_toolbar_open)) 以及與自訂工具列相關的事件中。 |
| [UNICODE\_NAME\_INFO](unicode_name_info) | 用於 [EE\_GET\_UNICODE\_NAME 訊息](../message/ee_get_unicode_name)。 |
| [UNPIVOT\_INFO](unpivot_info) | 用於 [EE\_UNPIVOT](../message/ee_unpivot) 訊息中。 |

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
