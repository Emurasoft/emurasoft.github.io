# EmEditor for Mac 的键盘快捷键

EmEditor for Mac 有两套默认键盘快捷键：

- **Mac 默认** 遵循 macOS 的惯例。带 Ctrl 的 Windows 快捷键通常变为同一个键加 ⌘ (Command)；如果 macOS 对某个命令有自己的按键，则使用该按键：⇧⌘Z 为 **重做**，⌘G 为 **查找下一个**，⌥⌘F 为 **替换**，⌘L 为 **跳转**。光标键的工作方式与其他 Mac App 相同。除非你选择另一套，否则使用这一套。
- **Windows 风格** 在 Mac 允许的范围内尽量保留 EmEditor for Windows 的快捷键：Ctrl 变为 ⌘，Alt 变为 ⌥ (Option)，Shift 仍为 ⇧。功能键、Home、End、Page Up 和 Page Down 的工作方式与在 Windows 上相同。

本帮助的命令页面将 Windows 快捷键显示为 **默认快捷键**，将 **Mac 默认** 这一套的快捷键显示为 **默认快捷键 (Mac)**。下面的[表格](#all-default-shortcuts)列出了这两套快捷键。

## 符号

符号 | 按键
--|--
⌘ | Command
⌥ | Option
⇧ | Shift
⌃ | Control
⌫ | Delete（退格）
⌦ | 向前删除（在没有该键的键盘上为 Fn+Delete）
↩ | Return
⇥ | Tab
← → ↑ ↓ | 箭头键

## 选择一套快捷键

- 在启动窗口中，在 **快捷键** 列表中选择 **Mac 默认** 或 **Windows 风格**。这会将所有配置的快捷键重置为该套快捷键。如果你会因此丢失自己更改过的快捷键，EmEditor 会先询问。
- 要只更改一个配置，请打开配置属性的 [**键盘** 页面](../../dlg/properties/keyboard/index)，点击 **重置**，然后选择 **Mac 默认** 或 **Windows 风格**。

当某个配置的快捷键与该套快捷键不同时，启动窗口会在该套快捷键的名称后显示 **(已修改)**。

与在 Windows 上一样，你可以在配置属性的 **键盘** 页面上更改任何命令的快捷键。**帮助** 菜单上的 **键盘映射** 会列出当前生效的快捷键。

## 注意事项

- **macOS 保留的快捷键。** 两套快捷键都不使用 ⌘Tab、⌘\`、⌘空格键、⌃空格键、⇧⌘Q、⌃⌘Q、⌥⌘D、⌃⌘D、截屏按键（⇧⌘3、⇧⌘4、⇧⌘5），以及 ⌃ 加箭头键（调度中心）。⌘Q 始终退出 EmEditor。
- **Windows 风格从 macOS 取用的快捷键。** 使用 **Windows 风格** 时，⌘H 是 **替换** 而不是 **隐藏 EmEditor**，⌘M 是 **下一拼写错误** 而不是 **最小化**，⌘. 是 **查找匹配的标签**。EmEditor 在应用该套快捷键之前会列出这些快捷键。
- **Option 加字母会输入字符。** 在 Mac 上，⌥ 加字母、数字或标点符号键会输入一个字符（⌥2 输入 ™）。因此，带 Alt 和这类按键的 Windows 快捷键在两套快捷键中都使用 ⌥⌘：Alt+N（**编号**）为 ⌥⌘N。
- **功能键。** 在 Mac 笔记本电脑上，除非按住 Fn 或在系统设置中更改此行为，否则 F1 至 F12 用于控制亮度、音量和媒体。常用命令在 **Mac 默认** 这一套中也有带 ⌘ 的快捷键。F11 在 macOS 中默认为 **显示桌面**，因此只有在系统设置中释放该键之后，用于 **布局** 的 F11 才有效。
- **带重音符号的字符。** **Mac 默认** 这一套没有用于插入重音符号和特殊字符的命令的快捷键，因为 macOS 通过 ⌥（⌥E，然后按一个字母，可输入尖音符）或按住字母键来输入它们。
- **Emacs 风格的按键。** ⌃A、⌃E、⌃F、⌃B、⌃N、⌃P、⌃D、⌃H 以及 macOS 文本系统的其他按键在编辑器中有效。
- **其他语言的键盘。** macOS 会将带标点符号键的快捷键（例如 ⌘] 和 ⌘;）移到你的键盘布局所具有的按键上。

## 所有默认快捷键 {#all-default-shortcuts}

**Mac 默认** 和 **Windows 风格** 是 EmEditor for Mac 的两套快捷键。最后一列显示 EmEditor for Windows 的快捷键以供比较。一个命令有多个快捷键时，以逗号分隔。

### 文件

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[新建文本](../../cmd/file/file_new) | ⌘N | ⌘N | CTRL+N
[打开](../../cmd/file/file_open) | ⌘O | ⌘O | CTRL+O
[保存](../../cmd/file/file_save) | ⌘S | ⌘S | CTRL+S
[保存并关闭](../../cmd/file/file_save_exit) | ⌃⌘W | ⌘E | CTRL+E
[保存并全部关闭](../../cmd/file/save_exit_all) | ⌃⌥⌘W | ⇧⌘E | CTRL+SHIFT+E
[关闭](../../cmd/file/app_exit) | ⌘W | ⌘W, ⌘F4 | CTRL+F4 或 CTRL+W
[全部关闭](../../cmd/file/exit_all) | ⌥⌘W | ⌥⌘W | ALT+SHIFT+X
[最后关闭的文件](../../cmd/file/most_recent_closed_file) | ⇧⌘T | ⇧⌘T | CTRL+SHIFT+T
[打印](../../cmd/file/file_print) | ⌘P | ⌘P | CTRL+P
[保存默认工作区](../../cmd/file/save_workspace) | ⌃⌘S | ⇧⌘0 | CTRL+SHIFT+0
[还原默认工作区](../../cmd/file/load_workspace) | ⌥⌘0 | ⌥⌘0 | ALT+0

### 编辑

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[撤消](../../cmd/edit/edit_undo) | ⌘Z | ⌘Z | CTRL+Z 或 ALT+BACKSPACE
[重做](../../cmd/edit/edit_redo) | ⇧⌘Z | ⌘Y | CTRL+Y
[剪切](../../cmd/edit/edit_cut) | ⌘X | ⌘X, ⇧⌦ | CTRL+X 或 SHIFT+DELETE
[复制](../../cmd/edit/edit_copy) | ⌘C | ⌘C, ⌘Insert | CTRL+C 或 CTRL+INSERT
[粘贴](../../cmd/edit/edit_paste) | ⌘V | ⌘V, ⇧Insert | CTRL+V 或 Shift+Insert
[显示剪贴板记录](../../cmd/edit/clipboard_history) | ⇧⌘V | ⇧⌘V, ⇧⌘Insert | CTRL+SHIFT+V, CTRL+SHIFT+INSERT
[粘贴为系统默认编码](../../cmd/edit/edit_paste_ansi) | 无 | 无 | ALT+CTRL+V
[粘贴包含换行符](../../cmd/edit/paste_return) | ⌘J | ⌘J | CTRL+J
[复制引用并取消选择](../../cmd/edit/edit_copy_prefix_deselect) | ⌥⌘C | ⌥⌘C | CTRL+SHIFT+Q
[剪切行](../../cmd/edit/edit_cut_line) | ⌥⌘X | ⌘L | CTRL+L
[删除行](../../cmd/edit/delete_line) | ⇧⌘L | ⇧⌘L | CTRL+SHIFT+L
[重复行](../../cmd/insert/duplicate_line) | ⌥⇧⌘↓ | ⇧⌘Y | CTRL+SHIFT+Y
[向上移动行](../../cmd/edit/move_line_up) | ⌥⌘[ | ⇧⌘↑ | CTRL + SHIFT + UP
[向下移动行](../../cmd/edit/move_line_down) | ⌥⌘] | ⇧⌘↓ | CTRL + SHIFT + DOWN
[在上方插入一行](../../cmd/insert/line_open_above) | ⇧↩ | ⇧↩ | SHIFT+ENTER
[在下方插入一行](../../cmd/insert/line_open_below) | ⇧⌘↩ | ⇧⌘↩ | CTRL+SHIFT+ENTER
[全选](../../cmd/edit/edit_select_all) | ⌘A | ⌘A | CTRL+A
[选择所有匹配结果](../../cmd/search/select_all_occurrences) | ⇧⌘A | ⇧⌘A | CTRL+Shift+A
[添加下一个匹配结果](../../cmd/search/add_next_occurrence) | ⌘R | ⌘R | CTRL+R
[跳转](../../cmd/edit/jump) | ⌘L | ⌘G | CTRL+G
[后退](../../cmd/edit/caret_back) | ⌃- | ⌥← | ALT + LEFT
[前进](../../cmd/edit/caret_forward) | ⌃⇧- | ⌥→ | ALT + RIGHT
[移动到上次编辑位置](../../cmd/edit/move_last_edit) | ⌥⌘Z | ⇧⌘Z | CTRL + SHIFT + Z
[还原窗口位置](../../cmd/window/restore_pos) | ⌘9 | ⌘9 | CTRL + 9
[查找配对的括号](../../cmd/edit/next_paren) | ⌃] | ⌘] | CTRL+\]
[扩展选区到配对的括号](../../cmd/edit/shift_next_paren) | ⌃⇧] | ⇧⌘] | CTRL+SHIFT+\]
[查找匹配标签](../../cmd/edit/next_tag) | ⌃. | ⌘. | CTRL+.
[扩展选区至匹配的标签](../../cmd/edit/shift_next_tag) | ⌃⇧. | ⇧⌘. | CTRL+SHIFT+.
[重复上一命令](../../cmd/edit/repeat_last_command) | ⇧⌘R | ⇧⌘G | CTRL+Shift+G
[插入/改写](../../cmd/insert/insert) | Insert | Insert | Insert
[当前配置属性](../../cmd/tools/customize) | ⌥⌘, | ⌥↩, ⌥⌘, | ALT+ENTER

### 插入

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[日期与时间](../../cmd/insert/insert_date_time) | ⇧F5 | ⇧F5 | SHIFT+F5
[插入特殊字符](../../cmd/insert/insert_control) | ⇧⌘I | ⇧⌘I | CTRL + SHIFT + I
[插入表情符号](../../cmd/insert/insert_emoji) | ⌃⌘Space | ⌃⌘Space | 无
[编号](../../cmd/insert/numbering) | ⌥⌘N | ⌥⌘N | ALT+N
[插入锐音符](../../cmd/insert/insert_acute) | 无 | ⌘' | CTRL+'
[插入抑音符](../../cmd/insert/insert_grave) | 无 | 无 | CTRL+\`
[插入扬抑符](../../cmd/insert/insert_circumflex) | 无 | ⇧⌘6 | CTRL+SHIFT+6
[插入波形符](../../cmd/insert/insert_tilde) | 无 | 无 | CTRL+SHIFT+\`
[插入分音符](../../cmd/insert/insert_diaeresis) | 无 | ⇧⌘; | CTRL + SHIFT + ;
[插入下加符](../../cmd/insert/insert_cedilla) | 无 | 无 | CTRL + ,
[插入上圆圈符](../../cmd/insert/insert_ring_above) | 无 | ⇧⌘2 | CTRL+SHIFT+2
[插入合字](../../cmd/insert/insert_ligature) | 无 | ⇧⌘7 | CTRL+SHIFT+7
[插入划线符](../../cmd/insert/insert_stroke) | 无 | ⌘/ | CTRL+/
[插入变音符](../../cmd/insert/insert_caron) | 无 | ⌥⇧⌘6 | ALT+SHIFT+6
[插入长音符](../../cmd/insert/insert_macron) | 无 | 无 | ALT + -
[插入版权符](../../cmd/insert/insert_copyright) | 无 | 无 | ALT+CTRL+C
[插入注册符](../../cmd/insert/insert_registered) | 无 | ⌥⌘R | ALT+CTRL+R
[插入商标符](../../cmd/insert/insert_trademark) | 无 | ⌥⌘T | ALT+CTRL+T
[插入欧元符](../../cmd/insert/insert_euro) | 无 | ⌥⌘E | ALT+CTRL+E
[插入倒转的感叹号](../../cmd/insert/insert_inverted_exclamation) | 无 | ⌥⇧⌘1 | ALT+CTRL+SHIFT+1
[插入倒转的问号](../../cmd/insert/insert_inverted_question) | 无 | ⌥⇧⌘/ | ALT+CTRL+SHIFT+/

### 转换

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[小写](../../cmd/convert/make_lower) | ⌘U | ⌘U | CTRL+U
[大写](../../cmd/convert/make_upper) | ⇧⌘U | ⇧⌘U | CTRL+SHIFT+U
[半角/全角转换](../../cmd/edit/convert) | ⌘T | ⌘T | CTRL+T
[粗体](../../cmd/edit/markdown_bold) | ⌘B | ⌘B | CTRL+B
[字符代码值](../../cmd/view/watch_char_code) | ⌘I | ⌘I | CTRL+I
[增加行缩进](../../cmd/convert/indent) | ⌘] | 无 | 无
[减少行缩进](../../cmd/convert/unindent) | ⌘[ | ⇧⇥ | SHIFT + TAB

### 书签

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[设置或清除书签](../../cmd/bookmarks/bookmark_toggle) | ⌘F2 | ⌘F2 | CTRL+F2 或 Ctrl+K, K
[转到本组文档的下一个书签](../../cmd/bookmarks/bookmark_next) | F2 | F2 | F2
[转到本组文档的上一个书签](../../cmd/bookmarks/bookmark_prev) | ⇧F2 | ⇧F2 | SHIFT+F2
[清除当前文档中的所有书签](../../cmd/bookmarks/bookmark_clear) | ⇧⌘F2 | ⇧⌘F2 | CTRL+SHIFT+F2 或 Ctrl+K, L

### 搜索

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[查找](../../cmd/search/edit_find) | ⌘F | ⌘F | CTRL+F
[查找下一个](../../cmd/search/edit_repeat) | ⌘G, F3 | F3 | F3
[查找上一个](../../cmd/search/edit_repeat_back) | ⇧⌘G, ⇧F3 | ⇧F3 | SHIFT+F3
[查找下一个字](../../cmd/search/find_next_word) | ⌥⌘G, ⌘F3 | ⌘F3 | Ctrl+F3
[查找上一个字](../../cmd/search/find_prev_word) | ⌥⇧⌘G, ⇧⌘F3 | ⇧⌘F3 | CTRL+SHIFT+F3
[取消查找高亮](../../cmd/search/erase_find_hilite) | ⌥F3 | ⌥F3 | ALT+F3
[替换](../../cmd/search/edit_replace) | ⌥⌘F | ⌘H | CTRL+H
[在文件中查找](../../cmd/search/grep) | ⇧⌘F | ⇧⌘F | CTRL+SHIFT+F
[在文件中替换](../../cmd/search/replace_in_files) | ⌥⇧⌘F | ⇧⌘H | CTRL+SHIFT+H
[将焦点移至查找工具栏](../../cmd/search/focus_find_bar) | ⌘D | ⌘D | CTRL+D
[将焦点设置在筛选工具栏](../../cmd/search/focus_filter_bar) | ⇧⌘D | ⇧⌘D | CTRL+SHIFT+D
[查找下一个警告/Unicode 字符](../../cmd/search/find_next_unicode) | F9 | F9 | F9
[查找上一个警告/Unicode 字符](../../cmd/search/find_prev_unicode) | ⇧F9 | ⇧F9 | SHIFT+F9
[取消 Unicode 高亮](../../cmd/search/erase_unicode_hilite) | ⌥F9 | ⌥F9 | ALT+F9
[下一拼写错误](../../cmd/edit/spell_next) | ⌘; | ⌘M | CTRL+M
[上一拼写错误](../../cmd/edit/spell_prev) | ⌥⌘; | ⇧⌘M | CTRL+SHIFT+M
[跳转到下一个](../../cmd/edit/jump_next) | ⌘', F4 | F4 | F4
[跳转到上一个](../../cmd/edit/jump_prev) | ⇧⌘', ⇧F4 | ⇧F4 | SHIFT+F4
[跳转至标签](../../cmd/edit/tag_jump) | ⌃⌘J, F10 | F10 | F10
[快速启动](../../cmd/tools/search_all_commands) | ⌘K | ⌘K | CTRL+Q
[搜索命令指令](../../cmd/tools/ql_commands) | ⇧⌘C | ⇧⌘C | CTRL+SHIFT+C
[搜索选项指令](../../cmd/tools/ql_options) | ⇧⌘O | ⇧⌘O | CTRL+SHIFT+O
[搜索符号指令](../../cmd/search/ql_symbols) | 无 | 无 | CTRL+SHIFT+S

### 查看和窗口

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[不换行](../../cmd/view/wrap_none) | ⌘1 | ⌘1 | CTRL+1
[按字符换行](../../cmd/view/wrap_by_char) | ⌘2 | ⌘2 | CTRL+2
[按窗口换行](../../cmd/view/wrap_by_window) | ⌘3 | ⌘3 | CTRL+3
[按页面换行](../../cmd/view/wrap_by_paper) | ⌘4 | ⌘4 | CTRL+4
[重设字体大小](../../cmd/view/reset_font_size) | ⌘0 | ⌘0 | CTRL+0
[输出栏](../../cmd/view/view_output) | ⌥⌘2 | ⌥⌘2 | ALT+2
[布局](../../cmd/view/layout1) | ⌃⌘L, F11 | F11 | F11
[选择配置（弹出菜单）](../../cmd/tools/config_popup) | ⇧F11 | ⇧F11 | SHIFT + F11
[自定义栏选项](../../cmd/window/pane_menu) | ⌥⌘. | ⌥⌘. | ALT+.
[分割](../../cmd/window/window_split) | ⌘F12 | ⌘F12 | CTRL+F12
[移除分割](../../cmd/window/window_delete_panes) | ⇧F12 | ⇧F12 | SHIFT+F12
[切换水平分割](../../cmd/window/window_split_horz_toggle) | ⌥⌘- | ⌘- | CTRL + -
[下一个窗格](../../cmd/window/next_pane) | F6 | F6 | F6
[上一个窗格](../../cmd/window/prev_pane) | ⇧F6 | ⇧F6 | SHIFT+F6
[下一个](../../cmd/window/next_window) | ⌃⇥ | ⌃⇥ | CTRL+TAB
[上一个](../../cmd/window/prev_window) | ⌃⇧⇥ | ⌃⇧⇥ | CTRL+SHIFT+TAB
[右边的文档](../../cmd/window/right_doc) | ⇧⌘], ⌘F6 | ⌘F6 | CTRL + F6
[左边的文档](../../cmd/window/left_doc) | ⇧⌘[, ⇧⌘F6 | ⇧⌘F6 | CTRL + SHIFT + F6
[搜索帮助主题](../../cmd/help/help_finder) | ⌘?, ⌘F1 | ⌘?, ⌘F1 | CTRL+F1
[查找宏关键字](../../cmd/macros/macro_help_word) | F1 | F1 | F1

### 比较

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[下一更改](../../cmd/diff/compare_next) | ⌃⌘↓, F7 | F7 | F7
[上一更改](../../cmd/diff/compare_prev) | ⌃⌘↑, ⇧F7 | ⇧F7 | SHIFT+F7
[下一更改的字符](../../cmd/diff/compare_next_char) | ⌘F7 | ⌘F7 | CTRL+F7
[上一更改的字符](../../cmd/diff/compare_prev_char) | ⇧⌘F7 | ⇧⌘F7 | CTRL+SHIFT+F7
[重新扫描](../../cmd/diff/compare_rescan) | F5 | F5 | **F5**

### 选择

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[选择字符](../../cmd/edit/select_char) | F8 | F8 | F8
[选择行](../../cmd/edit/select_line) | ⌘F8 | ⌘F8 | CTRL+F8
[垂直选择](../../cmd/edit/select_box) | ⇧⌘F8 | ⇧⌘F8 | CTRL+Shift+F8
[选择单词](../../cmd/edit/select_word) | ⌥F8 | ⌥F8 | ALT+F8
[交换开始位置和结束位置](../../cmd/edit/switch_start_end_select) | ⇧F8 | ⇧F8 | Shift + F8
[向上扩展一行 (垂直选择模式)](../../cmd/edit/box_extend_up) | ⌃⇧↑ | ⌥⌘↑ | ALT+CTRL+向上键
[向下扩展一行 (垂直选择模式)](../../cmd/edit/box_extend_down) | ⌃⇧↓ | ⌥⌘↓ | ALT+CTRL+向下键
[向左扩展一个字符 (垂直选择模式)](../../cmd/edit/box_extend_left) | ⌃⇧← | ⌥⌘← | ALT+CTRL+向左键
[向右扩展一个字符 (垂直选择模式)](../../cmd/edit/box_extend_right) | ⌃⇧→ | ⌥⌘→ | ALT+CTRL+向右键
[取消多选区最上方选取](../../cmd/edit/cancel_top_sel) | ⌃⌥⌘↓ | ⌥⇧⌘↓ | ALT+CTRL+SHIFT+向下键
[取消多选区最下方选取](../../cmd/edit/cancel_bottom_sel) | ⌃⌥⌘↑ | ⌥⇧⌘↑ | ALT+CTRL+SHIFT+向上键
[取消](../../cmd/edit/escape) | Esc | Esc | ESC

### 光标移动和删除

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[左移一个字符](../../cmd/edit/left) | ←, ⌃B | ←, ⌃B | 向左键
[右移一个字符](../../cmd/edit/right) | →, ⌃F | →, ⌃F | 向右键
[上一行](../../cmd/edit/up) | ↑, ⌃P | ↑, ⌃P | 上移箭头
[下一行](../../cmd/edit/down) | ↓, ⌃N | ↓, ⌃N | 下移箭头
[往左扩展一个字符](../../cmd/edit/shift_left) | ⇧← | ⇧← | SHIFT + LEFT ARROW
[往右扩展一个字符](../../cmd/edit/shift_right) | ⇧→ | ⇧→ | SHIFT+RIGHT ARROW
[扩展选区到上一行](../../cmd/edit/shift_up) | ⇧↑ | ⇧↑ | Shift+上移箭头
[扩展选区到下一行](../../cmd/edit/shift_down) | ⇧↓ | ⇧↓ | SHIFT+下移箭头
[左移一个单词](../../cmd/edit/left_word) | ⌥← | ⌘← | CTRL+LEFT ARROW
[右移一个单词](../../cmd/edit/right_word) | ⌥→ | ⌘→ | CTRL+向右键
[往左扩展一个单词](../../cmd/edit/shift_left_word) | ⌥⇧← | ⇧⌘← | CTRL+SHIFT+LEFT ARROW
[往右扩展一个单词](../../cmd/edit/shift_right_word) | ⌥⇧→ | ⇧⌘→ | CTRL+SHIFT+向右键
[移至行首或文本起始位置](../../cmd/edit/home_text) | Home | Home | HOME
[扩展选区到行首或文本起始位置](../../cmd/edit/shift_home_text) | ⇧Home | ⇧Home | SHIFT+HOME
[移至行末](../../cmd/edit/end) | ⌘→, End | End | END
[扩展选区到行末](../../cmd/edit/shift_end) | ⇧⌘→, ⇧End | ⇧End | SHIFT+END
[移至行首](../../cmd/edit/home) | ⌘← | ⌥⌘Home | CTRL + ALT + HOME
[移至逻辑行行首](../../cmd/edit/logical_home) | ⌥↑, ⌃A | ⌥Home | ALT+HOME
[移至逻辑行行末](../../cmd/edit/logical_end) | ⌥↓, ⌃E | ⌥End | ALT+END
[扩展选区到逻辑行行首](../../cmd/edit/shift_logical_home) | ⌥⇧↑ | ⌥⇧Home | ALT+SHIFT+HOME
[扩展选区到逻辑行行末](../../cmd/edit/shift_logical_end) | ⌥⇧↓ | ⌥⇧End | ALT+SHIFT+END
[上一逻辑行](../../cmd/edit/prev_logical_line) | ⌘Page Up | ⌘Page Up | CTRL+PAGE UP
[下一逻辑行](../../cmd/edit/next_logical_line) | ⌘Page Down | ⌘Page Down | CTRL+PAGE DOWN
[文档顶部](../../cmd/edit/top) | ⌘↑, ⌘Home | ⌘Home | CTRL+HOME
[文档底部](../../cmd/edit/bottom) | ⌘↓, ⌘End | ⌘End | CTRL+END
[扩展选区到文档顶部](../../cmd/edit/shift_top) | ⇧⌘↑, ⇧⌘Home | ⇧⌘Home | CTRL+SHIFT+HOME
[扩展选区到文档底部](../../cmd/edit/shift_bottom) | ⇧⌘↓, ⇧⌘End | ⇧⌘End | CTRL+SHIFT+END
[上一页](../../cmd/edit/pageup) | ⌥Page Up | Page Up | PAGE UP
[下一页](../../cmd/edit/pagedown) | ⌥Page Down | Page Down | PAGE DOWN
[扩展选区到上一页](../../cmd/edit/shift_pageup) | ⇧Page Up | ⇧Page Up | SHIFT+PAGE UP
[扩展选区到下一页](../../cmd/edit/shift_pagedown) | ⇧Page Down | ⇧Page Down | SHIFT+PAGE DOWN
[窗口顶部](../../cmd/edit/window_top) | ⌃⌥Page Up | ⌥Page Up | ALT+PAGE UP
[窗口底部](../../cmd/edit/window_bottom) | ⌃⌥Page Down | ⌥Page Down | ALT+PAGE DOWN
[向上滚动一行](../../cmd/window/scroll_up) | ⌥⌘↑ | ⌘↑ | CTRL+上移箭头
[向下滚动一行](../../cmd/window/scroll_down) | ⌥⌘↓ | ⌘↓ | CTRL+下移箭头
[上边缘 (仅限单元格选择模式)](../../cmd/csv/top_edge) | 无 | 无 | CTRL+向上键 (仅限单元格选择模式)
[下边缘 (仅限单元格选择模式)](../../cmd/csv/bottom_edge) | 无 | 无 | CTRL+向下键 (仅限单元格选择模式)
[左边缘 (仅限单元格选择模式)](../../cmd/csv/left_edge) | 无 | 无 | CTRL+向左键 (仅限单元格选择模式)
[右边缘 (仅限单元格选择模式)](../../cmd/csv/right_edge) | 无 | 无 | CTRL+向右键 (仅限单元格选择模式)
[扩展到上边缘 (仅限单元格选择模式)](../../cmd/csv/shift_top_edge) | 无 | 无 | CTRL+SHIFT+向上键 (仅限单元格选择模式)
[扩展到下边缘 (仅限单元格选择模式)](../../cmd/csv/shift_bottom_edge) | 无 | 无 | CTRL+SHIFT+向下键 (仅限单元格选择模式)
[扩展到左边缘 (仅限单元格选择模式)](../../cmd/csv/shift_left_edge) | 无 | 无 | CTRL+SHIFT+向左键 (仅限单元格选择模式)
[扩展到右边缘 (仅限单元格选择模式)](../../cmd/csv/shift_right_edge) | 无 | 无 | CTRL+SHIFT+向右键 (仅限单元格选择模式)
[编辑单元格 (仅限单元格选择模式)](../../cmd/csv/csv_edit_cell) | 无 | 无 | F2 (仅限单元格选择模式)
[清除内容 (仅限单元格选择模式)](../../cmd/csv/clear_contents) | 无 | 无 | **DELETE** 键 (仅限单元格选择模式)
[上一单元格](../../cmd/csv/prev_cell) | ⌃⌥← | ⌥⇧← | ALT+SHIFT+向左键
[下一单元格](../../cmd/csv/next_cell) | ⌃⌥→ | ⌥⇧→ | ALT+SHIFT+向右键
[上一个节点](../../cmd/edit/outline_prev_node) | ⌃⌥↑ | ⌥↑ | Alt+Up
[下一个节点](../../cmd/edit/outline_next_node) | ⌃⌥↓ | ⌥↓ | Alt+Down
[扩展到上一个节点](../../cmd/edit/shift_prev_node) | ⌃⌥⇧↑ | ⌥⇧↑ | Alt+Shift+Up
[扩展到下一个节点](../../cmd/edit/shift_next_node) | ⌃⌥⇧↓ | ⌥⇧↓ | Alt+Shift+Down
[删除左侧字符](../../cmd/edit/back) | ⌫, ⌃H | ⌫ | Backspace
[删除](../../cmd/edit/delete) | ⌦, ⌃D | ⌦, ⇧⌫ | SHIFT+BACKSPACE 或 DELETE
[删除左侧单词](../../cmd/edit/delete_left_word) | ⌥⌫ | ⌘⌫ | CTRL+BACKSPACE
[删除右侧单词](../../cmd/edit/delete_right_word) | ⌥⌦ | ⌘⌦ | CTRL+DELETE
[删除单词](../../cmd/edit/delete_word) | ⌥⇧⌦ | ⇧⌘⌦ | CTRL+SHIFT+DELETE
[制表符或增加行缩进](../../cmd/edit/tab) | ⇥ | ⇥ | TAB
[左移制表符或减少行缩进](../../cmd/edit/shift_tab) | ⇧⇥ | 无 | 无

### 宏

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[开始/停止宏录制](../../cmd/macros/quick_macro_record) | ⌃⇧R | ⌃⇧R | CTRL+SHIFT+R
[运行宏](../../cmd/macros/quick_macro_run) | ⌃⇧P | ⌃⇧P | CTRL+SHIFT+P

### 工具

命令 | Mac 默认 | Windows 风格 | EmEditor for Windows
--|--|--|--
[终止工具任务](../../cmd/tools/terminate_tool) | 无 | 无 | CTRL+BREAK
[切换输入法](../../cmd/edit/toggle_ime) | 无 | 无 | CTRL+F11
[用户菜单(1)](../../cmd/tools/user_menu1) | 无 | 无 | CTRL + K
