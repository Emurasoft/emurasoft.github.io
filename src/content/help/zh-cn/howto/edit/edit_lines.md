# 移动、复制或删除行

你可以直接对整行进行操作，而无需先选择它。要对多行使用命令，请选择这些行。

| 操作 | 使用的命令 | Windows | Mac |
| --- | --- | --- | --- |
| 将行上移 | [**向上移动行**](../../cmd/edit/move_line_up) | **Ctrl+Shift+Up** | **⌥⌘[** |
| 将行下移 | [**向下移动行**](../../cmd/edit/move_line_down) | **Ctrl+Shift+Down** | **⌥⌘]** |
| 在下方添加该行的副本 | [**重复行**](../../cmd/insert/duplicate_line) | **Ctrl+Shift+Y** | **⌥⇧⌘↓** |
| 删除行 | [**删除行**](../../cmd/edit/delete_line) | **Ctrl+Shift+L** | **⇧⌘L** |
| 剪切行 | [**剪切行**](../../cmd/edit/edit_cut_line) | **Ctrl+L** | **⌥⌘X** |
| 在上方添加空行 | [**在上方插入一行**](../../cmd/insert/line_open_above) | **Shift+Enter** | **⇧↩** |

其中一些命令也可以在菜单上找到。要在下方添加空行，请在 **插入** 菜单上选择 [**在下方插入一行**](../../cmd/insert/line_open_below)。

## 通过拖动复制或移动文本

1. 选择文本。
2. 将它拖到另一个位置。如果要复制而不是移动，请在拖动时按住 **Ctrl** 键（Mac 上为 **⌥**）。

如果无法拖动，请打开 [**鼠标** 页面](../../dlg/customize/mouse/index)（位于 [**自定义**](../../cmd/tools/common_settings) 对话框中），然后勾选 **启用文本拖放**。

## 删除行的剩余部分

在 **编辑** 菜单上选择 **高级**，然后选择 [**删除到行末**](../../cmd/edit/delete_right_line)。这会删除从光标到行尾的文本。

## 另请参阅

- [对行或 CSV 行进行排序](edit_sort)
- [删除重复的行](edit_duplicates)
- [删除多余的空格和空行](edit_spaces)
