# Keyboard Shortcuts of EmEditor for Mac

EmEditor for Mac has two sets of default keyboard shortcuts:

- **Mac default** follows the conventions of macOS. A Windows shortcut with Ctrl usually becomes the same key with ⌘ (Command), and where macOS has its own key for a command, that key is used: ⇧⌘Z for **Redo**, ⌘G for **Find Next**, ⌥⌘F for **Replace**, ⌘L for **Go to Line**. The cursor keys work as in other Mac apps. This set is used unless you choose the other one.
- **Windows style** keeps the shortcuts of EmEditor for Windows as closely as a Mac allows: Ctrl becomes ⌘, Alt becomes ⌥ (Option), and Shift stays ⇧. Function keys, Home, End, Page Up, and Page Down work as on Windows.

The command pages of this help show the Windows shortcut as **Default Shortcut Key** and the shortcut of the **Mac default** set as **Default Shortcut Key (Mac)**. The [table](#all-default-shortcuts) below lists both sets.

## Symbols

Symbol | Key
--|--
⌘ | Command
⌥ | Option
⇧ | Shift
⌃ | Control
⌫ | Delete (backspace)
⌦ | Forward Delete (Fn+Delete on a keyboard without the key)
↩ | Return
⇥ | Tab
← → ↑ ↓ | Arrow keys

## To choose a set

- In the Start window, select **Mac default** or **Windows style** in the **Shortcut keys** list. This resets the shortcuts of all configurations to the set. EmEditor asks first if you would lose shortcuts that you changed.
- To change one configuration only, open the [**Keyboard** page](../../dlg/properties/keyboard/index) of Configuration Properties, click **Reset**, and select **Mac default** or **Windows style**.

The Start window shows **(modified)** after the name of the set when the shortcuts of a configuration differ from the set.

You can change the shortcut of any command on the **Keyboard** page of Configuration Properties, as on Windows. **Keyboard Map** on the **Help** menu lists the shortcuts that are in effect.

## Notes

- **Shortcuts that macOS keeps.** Neither set uses ⌘Tab, ⌘\`, ⌘Space, ⌃Space, ⇧⌘Q, ⌃⌘Q, ⌥⌘D, ⌃⌘D, the screenshot keys (⇧⌘3, ⇧⌘4, ⇧⌘5), or ⌃ with an arrow key (Mission Control). ⌘Q always quits EmEditor.
- **Shortcuts that Windows style takes from macOS.** With **Windows style**, ⌘H is **Replace** instead of **Hide EmEditor**, ⌘M is **Next Misspelling** instead of **Minimize**, and ⌘. is **Matching Tag**. EmEditor lists these shortcuts before it applies the set.
- **Option with a letter types a character.** On a Mac, ⌥ with a letter, a digit, or a punctuation key types a character (⌥2 types ™). A Windows shortcut with Alt and such a key therefore uses ⌥⌘ in both sets: Alt+N (**Numbering**) is ⌥⌘N.
- **Function keys.** On a Mac laptop, F1 to F12 control the brightness, the volume, and the media unless you hold Fn or change this in System Settings. The frequent commands also have a shortcut with ⌘ in the **Mac default** set. F11 is **Show Desktop** in macOS by default, so F11 for **Layout 1** works only after you free the key in System Settings.
- **Accented characters.** The **Mac default** set has no shortcuts for the commands that insert accents and special characters, because macOS types them with ⌥ (⌥E, then a letter, for an acute accent) or by holding a letter key.
- **Emacs-style keys.** ⌃A, ⌃E, ⌃F, ⌃B, ⌃N, ⌃P, ⌃D, ⌃H, and the other keys of the macOS text system work in the editor.
- **Keyboards of other languages.** macOS moves shortcuts with punctuation keys, such as ⌘] and ⌘;, to the keys that your keyboard layout has.

## All default shortcuts

**Mac default** and **Windows style** are the two sets of EmEditor for Mac. The last column shows the shortcut of EmEditor for Windows for comparison. More than one shortcut for a command is separated by a comma.

### File

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[New Text](../../cmd/file/file_new) | ⌘N | ⌘N | CTRL+N
[Open](../../cmd/file/file_open) | ⌘O | ⌘O | CTRL+O
[Save](../../cmd/file/file_save) | ⌘S | ⌘S | CTRL+S
[Save and Close](../../cmd/file/file_save_exit) | ⌃⌘W | ⌘E | CTRL+E
[Save and Close All](../../cmd/file/save_exit_all) | ⌃⌥⌘W | ⇧⌘E | CTRL+SHIFT+E
[Close](../../cmd/file/app_exit) | ⌘W | ⌘W, ⌘F4 | CTRL+F4 or CTRL+W
[Close All](../../cmd/file/exit_all) | ⌥⌘W | ⌥⌘W | ALT+SHIFT+X
[Most Recently Closed File](../../cmd/file/most_recent_closed_file) | ⇧⌘T | ⇧⌘T | CTRL + SHIFT + T
[Print](../../cmd/file/file_print) | ⌘P | ⌘P | CTRL+P
[Save Default Workspace](../../cmd/file/save_workspace) | ⌃⌘S | ⇧⌘0 | CTRL+SHIFT+0
[Restore Default Workspace](../../cmd/file/load_workspace) | ⌥⌘0 | ⌥⌘0 | ALT+0

### Edit

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Undo](../../cmd/edit/edit_undo) | ⌘Z | ⌘Z | CTRL+Z or ALT+BACKSPACE
[Redo](../../cmd/edit/edit_redo) | ⇧⌘Z | ⌘Y | CTRL+Y
[Cut](../../cmd/edit/edit_cut) | ⌘X | ⌘X, ⇧⌦ | CTRL+X or SHIFT+DELETE
[Copy](../../cmd/edit/edit_copy) | ⌘C | ⌘C, ⌘Insert | CTRL+C or CTRL+INSERT
[Paste](../../cmd/edit/edit_paste) | ⌘V | ⌘V, ⇧Insert | CTRL+V or Shift+Insert
[Show Clipboard History](../../cmd/edit/clipboard_history) | ⇧⌘V | ⇧⌘V, ⇧⌘Insert | CTRL+SHIFT+V, CTRL+SHIFT+INSERT
[Paste as System Default Encoding](../../cmd/edit/edit_paste_ansi) | None | None | ALT+CTRL+V
[Paste with Newline Characters](../../cmd/edit/paste_return) | ⌘J | ⌘J | CTRL+J
[Copy in Quotes and Deselect](../../cmd/edit/edit_copy_prefix_deselect) | ⌥⌘C | ⌥⌘C | CTRL+SHIFT+Q
[Cut Lines](../../cmd/edit/edit_cut_line) | ⌥⌘X | ⌘L | CTRL+L
[Delete Lines](../../cmd/edit/delete_line) | ⇧⌘L | ⇧⌘L | CTRL+SHIFT+L
[Duplicate Line](../../cmd/insert/duplicate_line) | ⌥⇧⌘↓ | ⇧⌘Y | CTRL+SHIFT+Y
[Move Line Up](../../cmd/edit/move_line_up) | ⌥⌘[ | ⇧⌘↑ | CTRL + SHIFT + UP
[Move Line Down](../../cmd/edit/move_line_down) | ⌥⌘] | ⇧⌘↓ | CTRL + SHIFT + DOWN
[Insert Empty Line Above](../../cmd/insert/line_open_above) | ⇧↩ | ⇧↩ | SHIFT+ENTER
[Insert Empty Line Below](../../cmd/insert/line_open_below) | ⇧⌘↩ | ⇧⌘↩ | CTRL+SHIFT+ENTER
[Select All](../../cmd/edit/edit_select_all) | ⌘A | ⌘A | CTRL+A
[Select All Occurrences](../../cmd/search/select_all_occurrences) | ⇧⌘A | ⇧⌘A | CTRL+Shift+A
[Add Next Occurrence](../../cmd/search/add_next_occurrence) | ⌘R | ⌘R | CTRL+R
[Jump](../../cmd/edit/jump) | ⌘L | ⌘G | CTRL+G
[Back](../../cmd/edit/caret_back) | ⌃- | ⌥← | ALT + LEFT
[Forward](../../cmd/edit/caret_forward) | ⌃⇧- | ⌥→ | ALT + RIGHT
[Move to Last Edited Position](../../cmd/edit/move_last_edit) | ⌥⌘Z | ⇧⌘Z | CTRL + SHIFT + Z
[Restore Window Position](../../cmd/window/restore_pos) | ⌘9 | ⌘9 | CTRL + 9
[Find Matching Parenthesis/Bracket](../../cmd/edit/next_paren) | ⌃] | ⌘] | CTRL+\]
[Matching Parenthesis/Bracket Extend](../../cmd/edit/shift_next_paren) | ⌃⇧] | ⇧⌘] | CTRL+SHIFT+\]
[Find Matching Tag](../../cmd/edit/next_tag) | ⌃. | ⌘. | CTRL+.
[Matching Tag Extend](../../cmd/edit/shift_next_tag) | ⌃⇧. | ⇧⌘. | CTRL+SHIFT+.
[Repeat Last Command](../../cmd/edit/repeat_last_command) | ⇧⌘R | ⇧⌘G | CTRL+Shift+G
[Insert/Overwrite](../../cmd/insert/insert) | Insert | Insert | Insert
[Properties for Current Configuration](../../cmd/tools/customize) | ⌥⌘, | ⌥↩, ⌥⌘, | ALT+ENTER

### Insert

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Date and Time](../../cmd/insert/insert_date_time) | ⇧F5 | ⇧F5 | SHIFT+F5
[Insert Special Character](../../cmd/insert/insert_control) | ⇧⌘I | ⇧⌘I | CTRL + SHIFT + I
[Insert Emoji](../../cmd/insert/insert_emoji) | ⌃⌘Space | ⌃⌘Space | None
[Numbering](../../cmd/insert/numbering) | ⌥⌘N | ⌥⌘N | ALT+N
[Insert Acute](../../cmd/insert/insert_acute) | None | ⌘' | CTRL+'
[Insert Grave](../../cmd/insert/insert_grave) | None | None | CTRL+\`
[Insert Circumflex](../../cmd/insert/insert_circumflex) | None | ⇧⌘6 | CTRL+SHIFT+6
[Insert Tilde](../../cmd/insert/insert_tilde) | None | None | CTRL+SHIFT+\`
[Insert Diaeresis](../../cmd/insert/insert_diaeresis) | None | ⇧⌘; | CTRL + SHIFT + ;
[Insert Cedilla](../../cmd/insert/insert_cedilla) | None | None | CTRL + ,
[Insert Ring](../../cmd/insert/insert_ring_above) | None | ⇧⌘2 | CTRL+SHIFT+2
[Insert Ligature](../../cmd/insert/insert_ligature) | None | ⇧⌘7 | CTRL+SHIFT+7
[Insert Stroke](../../cmd/insert/insert_stroke) | None | ⌘/ | CTRL+/
[Insert Caron](../../cmd/insert/insert_caron) | None | ⌥⇧⌘6 | ALT+SHIFT+6
[Insert Macron](../../cmd/insert/insert_macron) | None | None | ALT + -
[Insert Copyright](../../cmd/insert/insert_copyright) | None | None | ALT+CTRL+C
[Insert Registered](../../cmd/insert/insert_registered) | None | ⌥⌘R | ALT+CTRL+R
[Insert Trademark](../../cmd/insert/insert_trademark) | None | ⌥⌘T | ALT+CTRL+T
[Insert Euro](../../cmd/insert/insert_euro) | None | ⌥⌘E | ALT+CTRL+E
[Insert Inverted Exclamation Mark](../../cmd/insert/insert_inverted_exclamation) | None | ⌥⇧⌘1 | ALT+CTRL+SHIFT+1
[Insert Inverted Question Mark](../../cmd/insert/insert_inverted_question) | None | ⌥⇧⌘/ | ALT+CTRL+SHIFT+/

### Convert

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Lowercase](../../cmd/convert/make_lower) | ⌘U | ⌘U | CTRL+U
[Uppercase](../../cmd/convert/make_upper) | ⇧⌘U | ⇧⌘U | CTRL+SHIFT+U
[Half-Width/Full-Width Conversion](../../cmd/edit/convert) | ⌘T | ⌘T | CTRL+T
[Bold](../../cmd/edit/markdown_bold) | ⌘B | ⌘B | CTRL+B
[Character Code Value](../../cmd/view/watch_char_code) | ⌘I | ⌘I | CTRL+I
[Increase Line Indent](../../cmd/convert/indent) | ⌘] | None | None
[Decrease Line Indent](../../cmd/convert/unindent) | ⌘[ | ⇧⇥ | SHIFT + TAB

### Bookmarks

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Toggle Bookmark](../../cmd/bookmarks/bookmark_toggle) | ⌘F2 | ⌘F2 | CTRL+F2 or Ctrl+K, K
[Next Bookmark in This Group](../../cmd/bookmarks/bookmark_next) | F2 | F2 | F2
[Previous Bookmark in This Group](../../cmd/bookmarks/bookmark_prev) | ⇧F2 | ⇧F2 | SHIFT+F2
[Clear All Bookmarks in This Document](../../cmd/bookmarks/bookmark_clear) | ⇧⌘F2 | ⇧⌘F2 | CTRL+SHIFT+F2 or Ctrl+K, L

### Search

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Find](../../cmd/search/edit_find) | ⌘F | ⌘F | CTRL+F
[Find Next](../../cmd/search/edit_repeat) | ⌘G, F3 | F3 | F3
[Find Previous](../../cmd/search/edit_repeat_back) | ⇧⌘G, ⇧F3 | ⇧F3 | SHIFT+F3
[Find Next Word](../../cmd/search/find_next_word) | ⌥⌘G, ⌘F3 | ⌘F3 | Ctrl+F3
[Find Previous Word](../../cmd/search/find_prev_word) | ⌥⇧⌘G, ⇧⌘F3 | ⇧⌘F3 | CTRL+SHIFT+F3
[Clear Find Highlight](../../cmd/search/erase_find_hilite) | ⌥F3 | ⌥F3 | ALT+F3
[Replace](../../cmd/search/edit_replace) | ⌥⌘F | ⌘H | CTRL+H
[Find in Files](../../cmd/search/grep) | ⇧⌘F | ⇧⌘F | CTRL+SHIFT+F
[Replace in Files](../../cmd/search/replace_in_files) | ⌥⇧⌘F | ⇧⌘H | CTRL+SHIFT+H
[Set Focus to Find Toolbar](../../cmd/search/focus_find_bar) | ⌘D | ⌘D | CTRL+D
[Set Focus to Filter Toolbar](../../cmd/search/focus_filter_bar) | ⇧⌘D | ⇧⌘D | Ctrl+Shift+D
[Find Next Warning Character/Unicode](../../cmd/search/find_next_unicode) | F9 | F9 | F9
[Find Previous Warning Character/Unicode](../../cmd/search/find_prev_unicode) | ⇧F9 | ⇧F9 | SHIFT+F9
[Clear Unicode Highlight](../../cmd/search/erase_unicode_hilite) | ⌥F9 | ⌥F9 | ALT+F9
[Next Misspelling](../../cmd/edit/spell_next) | ⌘; | ⌘M | CTRL+M
[Previous Misspelling](../../cmd/edit/spell_prev) | ⌥⌘; | ⇧⌘M | CTRL+SHIFT+M
[Jump Next](../../cmd/edit/jump_next) | ⌘', F4 | F4 | F4
[Jump Previous](../../cmd/edit/jump_prev) | ⇧⌘', ⇧F4 | ⇧F4 | SHIFT+F4
[Tag Jump](../../cmd/edit/tag_jump) | ⌃⌘J, F10 | F10 | F10
[Quick Launch](../../cmd/tools/search_all_commands) | ⌘K | ⌘K | CTRL+Q
[Search Commands](../../cmd/tools/ql_commands) | ⇧⌘C | ⇧⌘C | CTRL+SHIFT+C
[Search Options](../../cmd/tools/ql_options) | ⇧⌘O | ⇧⌘O | CTRL+SHIFT+O
[Search Symbols](../../cmd/search/ql_symbols) | None | None | CTRL+SHIFT+S

### View and Window

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[No Wrap](../../cmd/view/wrap_none) | ⌘1 | ⌘1 | CTRL+1
[Wrap by Characters](../../cmd/view/wrap_by_char) | ⌘2 | ⌘2 | CTRL+2
[Wrap by Window](../../cmd/view/wrap_by_window) | ⌘3 | ⌘3 | CTRL+3
[Wrap by Page](../../cmd/view/wrap_by_paper) | ⌘4 | ⌘4 | CTRL+4
[Reset Font Size](../../cmd/view/reset_font_size) | ⌘0 | ⌘0 | CTRL+0
[Output Bar](../../cmd/view/view_output) | ⌥⌘2 | ⌥⌘2 | ALT+2
[Layout](../../cmd/view/layout1) | ⌃⌘L, F11 | F11 | F11
[Select Configuration (Pop-up Menu)](../../cmd/tools/config_popup) | ⇧F11 | ⇧F11 | SHIFT + F11
[Custom Bar Options](../../cmd/window/pane_menu) | ⌥⌘. | ⌥⌘. | ALT+.
[Split](../../cmd/window/window_split) | ⌘F12 | ⌘F12 | CTRL+F12
[Remove Split](../../cmd/window/window_delete_panes) | ⇧F12 | ⇧F12 | SHIFT+F12
[Toggle Horizontal Split](../../cmd/window/window_split_horz_toggle) | ⌥⌘- | ⌘- | CTRL + -
[Next Pane](../../cmd/window/next_pane) | F6 | F6 | F6
[Previous Pane](../../cmd/window/prev_pane) | ⇧F6 | ⇧F6 | SHIFT+F6
[Next](../../cmd/window/next_window) | ⌃⇥ | ⌃⇥ | CTRL+TAB
[Previous](../../cmd/window/prev_window) | ⌃⇧⇥ | ⌃⇧⇥ | CTRL+SHIFT+TAB
[Right Document](../../cmd/window/right_doc) | ⇧⌘], ⌘F6 | ⌘F6 | CTRL + F6
[Left Document](../../cmd/window/left_doc) | ⇧⌘[, ⇧⌘F6 | ⇧⌘F6 | CTRL + SHIFT + F6
[Search Help Topics](../../cmd/help/help_finder) | ⌘?, ⌘F1 | ⌘?, ⌘F1 | CTRL+F1
[Find Macro Keyword](../../cmd/macros/macro_help_word) | F1 | F1 | F1

### Compare

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Next Change](../../cmd/diff/compare_next) | ⌃⌘↓, F7 | F7 | F7
[Previous Change](../../cmd/diff/compare_prev) | ⌃⌘↑, ⇧F7 | ⇧F7 | SHIFT+F7
[Next Changed Character](../../cmd/diff/compare_next_char) | ⌘F7 | ⌘F7 | CTRL+F7
[Previous Changed Character](../../cmd/diff/compare_prev_char) | ⇧⌘F7 | ⇧⌘F7 | CTRL+SHIFT+F7
[Rescan](../../cmd/diff/compare_rescan) | F5 | F5 | F5

### Selection

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Select Character](../../cmd/edit/select_char) | F8 | F8 | F8
[Select Line](../../cmd/edit/select_line) | ⌘F8 | ⌘F8 | CTRL+F8
[Select Vertically](../../cmd/edit/select_box) | ⇧⌘F8 | ⇧⌘F8 | CTRL+Shift+F8
[Select Word](../../cmd/edit/select_word) | ⌥F8 | ⌥F8 | ALT+F8
[Switch Starting Point and Ending Point](../../cmd/edit/switch_start_end_select) | ⇧F8 | ⇧F8 | Shift + F8
[Line Up Extend (Vertical Mode)](../../cmd/edit/box_extend_up) | ⌃⇧↑ | ⌥⌘↑ | ALT+CTRL+UP ARROW
[Line Down Extend (Vertical Mode)](../../cmd/edit/box_extend_down) | ⌃⇧↓ | ⌥⌘↓ | ALT+CTRL+DOWN ARROW
[Char Left Extend (Vertical Mode)](../../cmd/edit/box_extend_left) | ⌃⇧← | ⌥⌘← | ALT+CTRL+LEFT ARROW
[Char Right Extend (Vertical Mode)](../../cmd/edit/box_extend_right) | ⌃⇧→ | ⌥⌘→ | ALT+CTRL+RIGHT ARROW
[Deselect Top Selection from Multiple Selections](../../cmd/edit/cancel_top_sel) | ⌃⌥⌘↓ | ⌥⇧⌘↓ | ALT+CTRL+SHIFT+DOWN
[Deselect Bottom Selection from Multiple Selections](../../cmd/edit/cancel_bottom_sel) | ⌃⌥⌘↑ | ⌥⇧⌘↑ | ALT+CTRL+SHIFT+UP
[Cancel](../../cmd/edit/escape) | Esc | Esc | ESC

### Cursor Movement and Deletion

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Char Left](../../cmd/edit/left) | ←, ⌃B | ←, ⌃B | LEFT ARROW
[Char Right](../../cmd/edit/right) | →, ⌃F | →, ⌃F | RIGHT ARROW
[Line Up](../../cmd/edit/up) | ↑, ⌃P | ↑, ⌃P | UP ARROW
[Line Down](../../cmd/edit/down) | ↓, ⌃N | ↓, ⌃N | DOWN ARROW
[Char Left Extend](../../cmd/edit/shift_left) | ⇧← | ⇧← | SHIFT+LEFT ARROW
[Char Right Extend](../../cmd/edit/shift_right) | ⇧→ | ⇧→ | SHIFT+RIGHT ARROW
[Line Up Extend](../../cmd/edit/shift_up) | ⇧↑ | ⇧↑ | Shift+UP ARROW
[Line Down Extend](../../cmd/edit/shift_down) | ⇧↓ | ⇧↓ | SHIFT+DOWN ARROW
[Word Left](../../cmd/edit/left_word) | ⌥← | ⌘← | CTRL+LEFT ARROW
[Word Right](../../cmd/edit/right_word) | ⌥→ | ⌘→ | CTRL+RIGHT ARROW
[Word Left Extend](../../cmd/edit/shift_left_word) | ⌥⇧← | ⇧⌘← | CTRL+SHIFT+LEFT ARROW
[Word Right Extend](../../cmd/edit/shift_right_word) | ⌥⇧→ | ⇧⌘→ | CTRL+SHIFT+RIGHT ARROW
[Home or Start of Text](../../cmd/edit/home_text) | Home | Home | HOME
[Home or Start of Text Extend](../../cmd/edit/shift_home_text) | ⇧Home | ⇧Home | SHIFT+HOME
[End](../../cmd/edit/end) | ⌘→, End | End | END
[End Extend](../../cmd/edit/shift_end) | ⇧⌘→, ⇧End | ⇧End | SHIFT+END
[Home](../../cmd/edit/home) | ⌘← | ⌥⌘Home | CTRL + ALT + HOME
[Logical Home](../../cmd/edit/logical_home) | ⌥↑, ⌃A | ⌥Home | ALT+HOME
[Logical End](../../cmd/edit/logical_end) | ⌥↓, ⌃E | ⌥End | ALT+END
[Logical Home Extend](../../cmd/edit/shift_logical_home) | ⌥⇧↑ | ⌥⇧Home | ALT+SHIFT+HOME
[Logical End Extend](../../cmd/edit/shift_logical_end) | ⌥⇧↓ | ⌥⇧End | ALT+SHIFT+END
[Previous Logical Line](../../cmd/edit/prev_logical_line) | ⌘Page Up | ⌘Page Up | CTRL+PAGE UP
[Next Logical Line](../../cmd/edit/next_logical_line) | ⌘Page Down | ⌘Page Down | CTRL+PAGE DOWN
[Top](../../cmd/edit/top) | ⌘↑, ⌘Home | ⌘Home | CTRL+HOME
[Bottom](../../cmd/edit/bottom) | ⌘↓, ⌘End | ⌘End | CTRL+END
[Top Extend](../../cmd/edit/shift_top) | ⇧⌘↑, ⇧⌘Home | ⇧⌘Home | CTRL+SHIFT+HOME
[Bottom Extend](../../cmd/edit/shift_bottom) | ⇧⌘↓, ⇧⌘End | ⇧⌘End | CTRL+SHIFT+END
[Page Up](../../cmd/edit/pageup) | ⌥Page Up | Page Up | PAGE UP
[Page Down](../../cmd/edit/pagedown) | ⌥Page Down | Page Down | PAGE DOWN
[Page Up Extend](../../cmd/edit/shift_pageup) | ⇧Page Up | ⇧Page Up | SHIFT+PAGE UP
[Page Down Extend](../../cmd/edit/shift_pagedown) | ⇧Page Down | ⇧Page Down | SHIFT+PAGE DOWN
[Window Top](../../cmd/edit/window_top) | ⌃⌥Page Up | ⌥Page Up | ALT+PAGE UP
[Window Bottom](../../cmd/edit/window_bottom) | ⌃⌥Page Down | ⌥Page Down | ALT+PAGE DOWN
[Line Scroll Up](../../cmd/window/scroll_up) | ⌥⌘↑ | ⌘↑ | CTRL+UP ARROW
[Line Scroll Down](../../cmd/window/scroll_down) | ⌥⌘↓ | ⌘↓ | CTRL+DOWN ARROW
[Top Edge (Cell Selection Mode Only)](../../cmd/csv/top_edge) | None | None | CTRL+UP ARROW (Cell Selection Mode Only)
[Bottom Edge (Cell Selection Mode Only)](../../cmd/csv/bottom_edge) | None | None | CTRL+DOWN ARROW (Cell Selection Mode Only)
[Left Edge (Cell Selection Mode Only)](../../cmd/csv/left_edge) | None | None | CTRL+LEFT ARROW (Cell Selection Mode Only)
[Right Edge (Cell Selection Mode Only)](../../cmd/csv/right_edge) | None | None | CTRL+RIGHT ARROW (Cell Selection Mode Only)
[Top Edge Extend (Cell Selection Mode Only)](../../cmd/csv/shift_top_edge) | None | None | CTRL+SHIFT+UP ARROW (Cell Selection Mode Only)
[Bottom Edge Extend (Cell Selection Mode Only)](../../cmd/csv/shift_bottom_edge) | None | None | CTRL+SHIFT+DOWN ARROW (Cell Selection Mode Only)
[Left Edge Extend (Cell Selection Mode Only)](../../cmd/csv/shift_left_edge) | None | None | CTRL+SHIFT+LEFT ARROW (Cell Selection Mode Only)
[Right Edge Extend (Cell Selection Mode Only)](../../cmd/csv/shift_right_edge) | None | None | CTRL+SHIFT+RIGHT ARROW (Cell Selection Mode Only)
[Edit Cell (Cell Selection Mode Only)](../../cmd/csv/csv_edit_cell) | None | None | F2 (Cell Selection Mode Only)
[Clear Contents (Cell Selection Mode Only)](../../cmd/csv/clear_contents) | None | None | **DELETE** (Cell Selection mode only)
[Previous Cell](../../cmd/csv/prev_cell) | ⌃⌥← | ⌥⇧← | ALT+SHIFT+LEFT ARROW
[Next Cell](../../cmd/csv/next_cell) | ⌃⌥→ | ⌥⇧→ | ALT+SHIFT+RIGHT ARROW
[Previous Node](../../cmd/edit/outline_prev_node) | ⌃⌥↑ | ⌥↑ | Alt+Up
[Next Node](../../cmd/edit/outline_next_node) | ⌃⌥↓ | ⌥↓ | Alt+Down
[Previous Node Extend](../../cmd/edit/shift_prev_node) | ⌃⌥⇧↑ | ⌥⇧↑ | Alt+Shift+Up
[Next Node Extend](../../cmd/edit/shift_next_node) | ⌃⌥⇧↓ | ⌥⇧↓ | Alt+Shift+Down
[Delete Left Character](../../cmd/edit/back) | ⌫, ⌃H | ⌫ | Backspace
[Delete](../../cmd/edit/delete) | ⌦, ⌃D | ⌦, ⇧⌫ | SHIFT+BACKSPACE or DELETE
[Delete Left Word](../../cmd/edit/delete_left_word) | ⌥⌫ | ⌘⌫ | CTRL+BACKSPACE
[Delete Right Word](../../cmd/edit/delete_right_word) | ⌥⌦ | ⌘⌦ | CTRL+DELETE
[Delete Word](../../cmd/edit/delete_word) | ⌥⇧⌦ | ⇧⌘⌦ | CTRL+SHIFT+DELETE
[Tab or Increase Line Indent](../../cmd/edit/tab) | ⇥ | ⇥ | TAB
[Tab Left or Decrease Line Indent](../../cmd/edit/shift_tab) | ⇧⇥ | None | None

### Macros

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Start/Stop Macro Record](../../cmd/macros/quick_macro_record) | ⌃⇧R | ⌃⇧R | CTRL+SHIFT+R
[Run Macro](../../cmd/macros/quick_macro_run) | ⌃⇧P | ⌃⇧P | CTRL+SHIFT+P

### Tools

Command | Mac default | Windows style | EmEditor for Windows
--|--|--|--
[Terminate Tool Job](../../cmd/tools/terminate_tool) | None | None | CTRL+BREAK
[Toggle IME](../../cmd/edit/toggle_ime) | None | None | CTRL+F11
[User Menu (1)](../../cmd/tools/user_menu1) | None | None | CTRL + K
