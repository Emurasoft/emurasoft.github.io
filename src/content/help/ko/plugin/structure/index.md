# 구조체

예시는 이 구조체를 사용하는 [인라인 함수](../macro/index)의 페이지를 참조하십시오. 구조체를 사용하기 전에 모든 멤버를 0으로 설정하고, `cbSize` 멤버가 있으면 그 값도 설정하십시오.

| 구조체 | 설명 |
| --- | --- |
| [ACTIVE\_STRING\_INFO](active_string_info) | [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 메시지에서 사용됩니다. |
| [ATTR\_INFO](attr_info) | [EE\_GET\_ATTR](../message/ee_get_attr) 메시지에서 사용됩니다. |
| [AUTOFILL\_INFO](autofill_info) | [EE\_AUTOFILL](../message/ee_autofill) 메시지에서 사용됩니다. |
| [BATCH\_GREP\_INFO](batch_grep_info) | [Editor\_BatchFindInFiles](../macro/editor_batchfindinfiles) 및 [Editor\_BatchReplaceInFiles](../macro/editor_batchreplaceinfiles) 인라인 함수( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 및 [EE\_REPLACE\_IN\_FILESW 메시지](../message/ee_replace_in_filesw))에서 사용됩니다. |
| [BATCH\_INFO](batch_info) | [EE\_FIND\_REPLACE](../message/ee_find_replace) 메시지에서 사용됩니다. |
| [CELL\_LOGICAL\_INFO](cell_logical_info) | [EE\_INFO](../message/ee_info) 메시지에서 사용됩니다. |
| [CLIP\_INFO](clip_info) | [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지에서 사용됩니다. |
| [COLUMN\_INFO](column_info) | [SORT\_INFO 구조체](sort_info)에서 사용됩니다. |
| [COLUMN\_STRUCT](column_struct) | [Editor\_GetColumn](../macro/editor_getcolumn) 및 [Editor\_SetColumn](../macro/editor_setcolumn) 인라인 함수( [EE\_GET\_COLUMN](../message/ee_get_column) 및 [EE\_SET\_COLUMN](../message/ee_set_column) 메시지)에서 사용됩니다. |
| [COMPARE\_INFO](compare_info) | [EE\_COMPARE](../message/ee_compare) 메시지에서 사용됩니다. |
| [CONVERT\_CSV\_INFO](convert_csv_info) | [EE\_CONVERT\_CSV](../message/ee_convert_csv) 메시지에서 사용됩니다. |
| [CONVERT\_INFO](convert_info) | [EE\_CONVERT\_EX](../message/ee_convert_ex) 메시지에서 사용됩니다. |
| [CCustomizeInfo](customize_info) | 구성의 속성을 담고 있습니다. [EmEditor의 설정 (튜토리얼)](../tutorial/editor_settings)을 참조하십시오. |
| [CUSTOM\_BAR\_CLOSE\_INFO](custom_bar_close_info) | [EVENT\_CUSTOM\_BAR\_CLOSED](../event/index) 이벤트에서 사용됩니다. |
| [CUSTOM\_BAR\_INFO](custom_bar_info) | [Editor\_CustomBarOpen](../macro/editor_custombaropen) 인라인 함수( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 메시지)에서 사용됩니다. |
| [EDIT\_COLUMN\_INFO](edit_column_info) | [EE\_EDIT\_COLUMN](../message/ee_edit_column) 메시지에서 사용됩니다. |
| [EXEC\_PLUGIN\_INFO](exec_plugin_info) | [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) 메시지에서 사용됩니다. |
| [EXTRACT\_FREQUENT\_INFO](extract_frequent_info) | [EE\_EXTRACT\_FREQUENT](../message/ee_extract_frequent) 메시지에서 사용됩니다. |
| [FAST\_VIEW\_DIFF\_PATH\_INFO](fast_view_diff_path_info) | [EE\_INFO](../message/ee_info) 메시지에서 사용됩니다. |
| [FILE\_POS\_INFO](file_pos_info) | [EE\_INFO](../message/ee_info) 메시지에서 사용됩니다. |
| [FILTER\_INFO](filter_info) | [EE\_FILTER](../message/ee_filter) 메시지에서 사용됩니다. |
| [FILTER\_INFO\_EX](filter_info_ex) | [EE\_FILTER](../message/ee_filter) 및 [EE\_GET\_FILTER](../message/ee_get_filter) 메시지에서 사용됩니다. |
| [FIND\_REGEX\_INFO](find_regex_info) | [Editor\_FindRegex](../macro/editor_findregex) 인라인 함수( [EE\_FIND\_REGEX](../message/ee_find_regex) 메시지)에서 사용됩니다. |
| [FIND\_REGEX\_INFO\_EX](find_regex_info_ex) | [Editor\_FindRegex](../macro/editor_findregex) 인라인 함수( [EE\_FIND\_REGEX](../message/ee_find_regex) 메시지)에서 사용됩니다. |
| [FIND\_REPLACE\_INFO](find_replace_info) | [EE\_FIND\_REPLACE 메시지](../message/ee_find_replace)에서 사용됩니다. |
| [GET\_CELL\_INFO](get_cell_info) | [Editor\_GetCell](../macro/editor_getcell) 및 [Editor\_SetCell](../macro/editor_setcell) 인라인 함수( [EE\_GET\_CELL](../message/ee_get_cell) 및 [EE\_SET\_CELL](../message/ee_set_cell) 메시지)에서 사용됩니다. |
| [GET\_COLOR\_INFO](get_color_info) | [EE\_GET\_COLOR](../message/ee_get_color) 메시지에서 사용됩니다. |
| [GET\_LINE\_INFO](get_line_info) | [Editor\_GetLineA](../macro/editor_getlinea) 및 [Editor\_GetLineW](../macro/editor_getlinew) 인라인 함수( [EE\_GET\_LINEA](../message/ee_get_linea) 및 [EE\_GET\_LINEW](../message/ee_get_linew) 메시지)에서 사용됩니다. |
| [GREP\_INFOA](grep_infoa) | [Editor\_FindInFilesA](../macro/editor_findinfilesa) 인라인 함수 및 [Editor\_ReplaceInFilesA](../macro/editor_replaceinfilesa) 인라인 함수( [EE\_FIND\_IN\_FILESA](../message/ee_find_in_filesa) 메시지 및 [EE\_REPLACE\_IN\_FILESA](../message/ee_replace_in_filesa) 메시지)에서 사용됩니다. |
| [GREP\_INFOW](grep_infow) | [Editor\_FindInFilesW](../macro/editor_findinfilesw) 인라인 함수 및 [Editor\_ReplaceInFilesW](../macro/editor_replaceinfilesw) 인라인 함수( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 메시지 및 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 메시지)에서 사용됩니다. |
| [GREP\_INFO\_EX](grep_info_ex) | [Editor\_FindInFiles](../macro/editor_findinfiles) 인라인 함수 및 [Editor\_ReplaceInFiles](../macro/editor_replaceinfiles) 인라인 함수( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 메시지 및 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 메시지)에서 사용됩니다. |
| [HISTORY\_INFO](history_info) | [EVENT\_HISTORY](../event/index) 이벤트에서 사용됩니다. |
| [INFO\_EX\_DATA](info_ex_data) | [EE\_INFO\_EX 메시지](../message/ee_info_ex)에서 사용됩니다. |
| [JOIN\_INFO](join_info) | [EE\_JOIN](../message/ee_join) 메시지에서 사용됩니다. |
| [LOAD\_FILE\_INFO\_EX](load_file_info) | [Editor\_LoadFileA](../macro/editor_loadfilea), [Editor\_LoadFileW](../macro/editor_loadfilew), [Editor\_InsertFileA](../macro/editor_insertfilea) 및 [Editor\_InsertFileW](../macro/editor_insertfilew) 인라인 함수( [EE\_LOAD\_FILEA](../message/ee_load_filea), [EE\_LOAD\_FILEW](../message/ee_load_filew), [EE\_INSERT\_FILEA](../message/ee_insert_filea) 및 [EE\_INSERT\_FILEW](../message/ee_insert_filew) 메시지)에서 사용됩니다. |
| [MANAGE\_DUPLICATES\_INFO](manage_duplicates_info) | [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) 메시지에서 사용됩니다. |
| [MATCH\_REGEX\_INFO](match_regex_info) | [Editor\_MatchRegex](../macro/editor_matchregex) 인라인 함수( [EE\_MATCH\_REGEX](../message/ee_match_regex) 메시지)에서 사용됩니다. |
| [MATCH\_REGEX\_INFO\_EX](match_regex_info_ex) | [Editor\_MatchRegex](../macro/editor_matchregex) 인라인 함수( [EE\_MATCH\_REGEX](../message/ee_match_regex) 메시지)에서 사용됩니다. |
| [NUMBERING\_INFO](numbering_info) | [EE\_NUMBERING 메시지](../message/ee_numbering)에서 사용됩니다. |
| [OUTLINE\_ARRAY\_INFO](outline_array_info) | [Editor\_SetOutlineArray](../macro/editor_setoutlinearray) 인라인 함수( [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 메시지)에서 사용됩니다. |
| [PIVOT\_TABLE\_INFO](pivot_table_info) | [EE\_PIVOT\_TABLE](../message/ee_pivot_table) 메시지에서 사용됩니다. |
| [POINT\_PTR](point_ptr) | 점의 위치를 지정하는 데 사용됩니다. 32비트 플러그 인에서 POINT\_PTR은 POINT 구조체와 같습니다. 64비트 플러그 인에서는 각 필드가 32비트 정수에서 64비트 정수로 확장됩니다. |
| [PROCESS\_INFO](process_info) | [Editor\_OutputProcess](../macro/editor_outputprocess) 인라인 함수( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 메시지)에서 사용됩니다. |
| [QUERY\_STRING\_INFO](query_string_info) | [EE\_QUERY\_STRING\_EX](../message/ee_query_string_ex) 메시지에서 사용됩니다. |
| [REARRANGE\_COLUMNS\_INFO](rearrange_columns_info) | [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 메시지에서 사용됩니다. |
| [REG\_QUERY\_VALUE\_INFO](reg_query_value_info) | [EE\_REG\_QUERY\_VALUE](../message/ee_reg_query_value) 메시지에서 사용됩니다. |
| [REG\_SET\_VALUE\_INFO](reg_set_value_info) | [EE\_REG\_SET\_VALUE](../message/ee_reg_set_value) 메시지에서 사용됩니다. |
| [RUN\_MACRO\_INFO](run_macro_info) | [EE\_RUN\_MACRO](../message/ee_run_macro) 메시지에서 사용됩니다. |
| [SEL\_INFO](sel_info) | [Editor\_GetMultiSel](../macro/editor_getmultisel) 및 [Editor\_SetMultiSel](../macro/editor_setmultisel) 인라인 함수( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 및 [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 메시지)에서 사용됩니다. |
| [SIZE\_PTR](size_ptr) | 크기를 지정하는 데 사용됩니다. 32비트 플러그 인에서 SIZE\_PTR은 SIZE 구조체와 같습니다. 64비트 플러그 인에서는 각 필드가 32비트 정수에서 64비트 정수로 확장됩니다. |
| [SORT\_INFO](sort_info) | [EE\_SORT](../message/ee_sort) 메시지에서 사용됩니다. |
| [SPLIT\_COLUMN\_INFO](split_column_info) | [EE\_SPLIT\_COLUMN](../message/ee_split_column) 메시지에서 사용됩니다. |
| [STRING\_BUF](string_buf) | [EE\_INFO](../message/ee_info) 메시지에서 사용됩니다. |
| [SUM\_INFO](sum_info) | [EE\_INFO](../message/ee_info) 메시지에서 사용됩니다. |
| [TEMP\_INFO](temp_info) | [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지 및 [EVENT\_TEMP\_SAVING](../event/index) 이벤트에서 사용됩니다. |
| [TIP\_INFO](tip_info) | [EE\_SHOW\_TIP](../message/ee_show_tip) 메시지에서 사용됩니다. |
| [TOOLBAR\_INFO](toolbar_info) | [Editor\_ToolbarOpen](../macro/editor_toolbaropen) 인라인 함수( [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 메시지) 및 사용자 지정 도구 모음과 관련된 이벤트에서 사용됩니다. |
| [UNICODE\_NAME\_INFO](unicode_name_info) | [EE\_GET\_UNICODE\_NAME 메시지](../message/ee_get_unicode_name)에서 사용됩니다. |
| [UNPIVOT\_INFO](unpivot_info) | [EE\_UNPIVOT](../message/ee_unpivot) 메시지에서 사용됩니다. |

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
