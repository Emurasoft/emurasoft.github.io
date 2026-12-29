# 構造体

使用例については、これらの構造体を使用する[インライン関数](../macro/index)のページを参照してください。構造体を使用する前に、すべてのメンバーを 0 に設定し、`cbSize` メンバーがある場合はその値も設定してください。

| 構造体 | 説明 |
| --- | --- |
| [ACTIVE\_STRING\_INFO](active_string_info) | [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) メッセージで使用します。 |
| [ATTR\_INFO](attr_info) | [EE\_GET\_ATTR](../message/ee_get_attr) メッセージで使用します。 |
| [AUTOFILL\_INFO](autofill_info) | [EE\_AUTOFILL](../message/ee_autofill) メッセージで使用します。 |
| [BATCH\_GREP\_INFO](batch_grep_info) | [Editor\_BatchFindInFiles インライン関数](../macro/editor_batchfindinfiles)、 [Editor\_BatchReplaceInFiles インライン関数](../macro/editor_batchreplaceinfiles) ( [EE\_FIND\_IN\_FILESW メッセージ](../message/ee_find_in_filesw)、 [EE\_REPLACE\_IN\_FILESW メッセージ](../message/ee_replace_in_filesw)) で使用します。 |
| [BATCH\_INFO](batch_info) | [EE\_FIND\_REPLACE](../message/ee_find_replace) メッセージで使用します。 |
| [CELL\_LOGICAL\_INFO](cell_logical_info) | [EE\_INFO](../message/ee_info) メッセージで使用します。 |
| [CLIP\_INFO](clip_info) | [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージで使用します。 |
| [COLUMN\_INFO](column_info) | [SORT\_INFO](sort_info) 構造体で使用します。 |
| [COLUMN\_STRUCT](column_struct) | [Editor\_GetColumn](../macro/editor_getcolumn)、 [Editor\_SetColumn](../macro/editor_setcolumn) インライン関数 ( [EE\_GET\_COLUMN](../message/ee_get_column)、 [EE\_SET\_COLUMN](../message/ee_set_column) メッセージ) で使用します。 |
| [COMPARE\_INFO](compare_info) | [EE\_COMPARE](../message/ee_compare) メッセージで使用します。 |
| [CONVERT\_CSV\_INFO](convert_csv_info) | [EE\_CONVERT\_CSV](../message/ee_convert_csv) メッセージで使用します。 |
| [CONVERT\_INFO](convert_info) | [EE\_CONVERT\_EX](../message/ee_convert_ex) メッセージで使用します。 |
| [CCustomizeInfo](customize_info) | 構成のプロパティを表します。[EmEditor の設定を取得、変更する (チュートリアル)](../tutorial/editor_settings)を参照してください。 |
| [CUSTOM\_BAR\_CLOSE\_INFO](custom_bar_close_info) | [EVENT\_CUSTOM\_BAR\_CLOSED](../event/index) イベントで使用します。 |
| [CUSTOM\_BAR\_INFO](custom_bar_info) | [Editor\_CustomBarOpen](../macro/editor_custombaropen) インライン関数 ( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) メッセージ) で使用します。 |
| [EDIT\_COLUMN\_INFO](edit_column_info) | [EE\_EDIT\_COLUMN メッセージ](../message/ee_edit_column) で使用します。 |
| [EXEC\_PLUGIN\_INFO](exec_plugin_info) | [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) メッセージで使用します。 |
| [EXTRACT\_FREQUENT\_INFO](extract_frequent_info) | [EE\_EXTRACT\_FREQUENT メッセージ](../message/ee_extract_frequent) で使用します。 |
| [FAST\_VIEW\_DIFF\_PATH\_INFO](fast_view_diff_path_info) | [EE\_INFO](../message/ee_info) メッセージで使用します。 |
| [FILE\_POS\_INFO](file_pos_info) | [EE\_INFO](../message/ee_info) メッセージで使用します。 |
| [FILTER\_INFO](filter_info) | [EE\_FILTER](../message/ee_filter) メッセージで使用します。 |
| [FILTER\_INFO\_EX](filter_info_ex) | [EE\_FILTER](../message/ee_filter) メッセージと [EE\_GET\_FILTER](../message/ee_get_filter) メッセージで使用します。 |
| [FIND\_REGEX\_INFO](find_regex_info) | [Editor\_FindRegex](../macro/editor_findregex) インライン関数 ( [EE\_FIND\_REGEX](../message/ee_find_regex) メッセージ) で使用します。 |
| [FIND\_REGEX\_INFO\_EX](find_regex_info_ex) | [Editor\_FindRegex](../macro/editor_findregex) インライン関数 ( [EE\_FIND\_REGEX](../message/ee_find_regex) メッセージ) で使用します。 |
| [FIND\_REPLACE\_INFO](find_replace_info) | [EE\_FIND\_REPLACE](../message/ee_find_replace) メッセージで使用します。 |
| [GET\_CELL\_INFO](get_cell_info) | [Editor\_GetCell](../macro/editor_getcell)、 [Editor\_SetCell](../macro/editor_setcell) インライン関数 ( [EE\_GET\_CELL](../message/ee_get_cell)、 [EE\_SET\_CELL](../message/ee_set_cell) メッセージ) で使用します。 |
| [GET\_COLOR\_INFO](get_color_info) | [EE\_GET\_COLOR](../message/ee_get_color) メッセージで使用します。 |
| [GET\_LINE\_INFO](get_line_info) | [Editor\_GetLineA](../macro/editor_getlinea)、 [Editor\_GetLineW](../macro/editor_getlinew) インライン関数 ( [EE\_GET\_LINEA](../message/ee_get_linea)、 [EE\_GET\_LINEW](../message/ee_get_linew) メッセージ) で使用します。 |
| [GREP\_INFOA](grep_infoa) | [Editor\_FindInFilesA](../macro/editor_findinfilesa) インライン関数、 [Editor\_ReplaceInFilesA](../macro/editor_replaceinfilesa) インライン関数 ( [EE\_FIND\_IN\_FILESA](../message/ee_find_in_filesa) メッセージ、 [EE\_REPLACE\_IN\_FILESA](../message/ee_replace_in_filesa) メッセージ) で使用します。 |
| [GREP\_INFOW](grep_infow) | [Editor\_FindInFilesW](../macro/editor_findinfilesw) インライン関数、 [Editor\_ReplaceInFilesW](../macro/editor_replaceinfilesw) インライン関数 ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) メッセージ、 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) メッセージ) で使用します。 |
| [GREP\_INFO\_EX](grep_info_ex) | [Editor\_FindInFiles](../macro/editor_findinfiles) インライン関数、 [Editor\_ReplaceInFiles](../macro/editor_replaceinfiles) インライン関数 ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) メッセージ、 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) メッセージ) で使用します。 |
| [HISTORY\_INFO](history_info) | [EVENT\_HISTORY イベント](../event/index) で使用します。 |
| [INFO\_EX\_DATA](info_ex_data) | [EE\_INFO\_EX メッセージ](../message/ee_info_ex) で使用します。 |
| [JOIN\_INFO](join_info) | [EE\_JOIN](../message/ee_join) メッセージで使用します。 |
| [LOAD\_FILE\_INFO\_EX](load_file_info) | [Editor\_LoadFileA](../macro/editor_loadfilea)、 [Editor\_LoadFileW](../macro/editor_loadfilew)、 [Editor\_InsertFileA](../macro/editor_insertfilea)、 [Editor\_InsertFileW](../macro/editor_insertfilew) インライン関数 ( [EE\_LOAD\_FILEA](../message/ee_load_filea)、 [EE\_LOAD\_FILEW](../message/ee_load_filew)、 [EE\_INSERT\_FILEA](../message/ee_insert_filea)、 [EE\_INSERT\_FILEW](../message/ee_insert_filew) メッセージ) で使用します。 |
| [MANAGE\_DUPLICATES\_INFO](manage_duplicates_info) | [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) メッセージで使用します。 |
| [MATCH\_REGEX\_INFO](match_regex_info) | [Editor\_MatchRegex](../macro/editor_matchregex) インライン関数 ( [EE\_MATCH\_REGEX](../message/ee_match_regex) メッセージ) で使用します。 |
| [MATCH\_REGEX\_INFO\_EX](match_regex_info_ex) | [Editor\_MatchRegex](../macro/editor_matchregex) インライン関数 ( [EE\_MATCH\_REGEX](../message/ee_match_regex) メッセージ) で使用します。 |
| [NUMBERING\_INFO](numbering_info) | [EE\_NUMBERING メッセージ](../message/ee_numbering) で使用します。 |
| [OUTLINE\_ARRAY\_INFO](outline_array_info) | [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) メッセージ ( [Editor\_SetOutlineArray](../macro/editor_setoutlinearray) インライン関数) で使用します。 |
| [PIVOT\_TABLE\_INFO](pivot_table_info) | [EE\_PIVOT\_TABLE メッセージ](../message/ee_pivot_table) で使用します。 |
| [POINT\_PTR](point_ptr) | 様々な座標を表すのに使用します。32 ビット用プラグインでは、POINT 構造体と同じ意味です。64 ビット用プラグインでは、各フィールドが 32 ビットから 64 ビットに拡張されます。 |
| [PROCESS\_INFO](process_info) | [Editor\_OutputProcess](../macro/editor_outputprocess) インライン関数 ( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) メッセージ) で使用します。 |
| [QUERY\_STRING\_INFO](query_string_info) | [EE\_QUERY\_STRING\_EX](../message/ee_query_string_ex) メッセージで使用します。 |
| [REARRANGE\_COLUMNS\_INFO](rearrange_columns_info) | [EE\_REARRANGE\_COLUMNS メッセージ](../message/ee_rearrange_columns) で使用します。 |
| [REG\_QUERY\_VALUE\_INFO](reg_query_value_info) | [EE\_REG\_QUERY\_VALUE](../message/ee_reg_query_value) メッセージで使用します。 |
| [REG\_SET\_VALUE\_INFO](reg_set_value_info) | [EE\_REG\_SET\_VALUE](../message/ee_reg_set_value) メッセージで使用します。 |
| [RUN\_MACRO\_INFO](run_macro_info) | [EE\_RUN\_MACRO](../message/ee_run_macro) メッセージで使用します。 |
| [SEL\_INFO](sel_info) | [Editor\_GetMultiSel](../macro/editor_getmultisel)、 [Editor\_SetMultiSel](../macro/editor_setmultisel) インライン関数 ( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel)、 [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) メッセージ) で使用します。 |
| [SIZE\_PTR](size_ptr) | 様々なサイズを表すのに使用します。32 ビット用プラグインでは、SIZE 構造体と同じ意味です。64 ビット用プラグインでは、各フィールドが 32 ビットから 64 ビットに拡張されます。 |
| [SORT\_INFO](sort_info) | [EE\_SORT](../message/ee_sort) メッセージで使用します。 |
| [SPLIT\_COLUMN\_INFO](split_column_info) | [EE\_SPLIT\_COLUMN メッセージ](../message/ee_split_column) で使用します。 |
| [STRING\_BUF](string_buf) | [EE\_INFO](../message/ee_info) メッセージで使用します。 |
| [SUM\_INFO](sum_info) | [EE\_INFO](../message/ee_info) メッセージで使用します。 |
| [TEMP\_INFO](temp_info) | [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージ と [EVENT\_TEMP\_SAVING イベント](../event/index) で使用します |
| [TIP\_INFO](tip_info) | [EE\_SHOW\_TIP](../message/ee_show_tip) メッセージで使用します。 |
| [TOOLBAR\_INFO](toolbar_info) | [Editor\_ToolbarOpen](../macro/editor_toolbaropen) インライン関数 ( [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) メッセージ) やカスタム ツールバーに関連したイベントで使用します。 |
| [UNICODE\_NAME\_INFO](unicode_name_info) | [EE\_GET\_UNICODE\_NAME](../message/ee_get_unicode_name) メッセージで使用します。 |
| [UNPIVOT\_INFO](unpivot_info) | [EE\_UNPIVOT メッセージ](../message/ee_unpivot) で使用します。 |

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
