# 将行转换为注释

你可以将源代码中的行转换为注释，让程序忽略它们。

1. 选择行。如果只需要将当前行转换为注释，则无需选择任何内容。
2. 在 **转换** 菜单上选择 [**注释**](../../cmd/convert/edit_comment)。

要删除注释标记，请选择 [**取消注释**](../../cmd/convert/edit_uncomment)。

在 Windows 上，你也可以依次按 **Ctrl+K** 和 **C** 来添加标记，或依次按 **Ctrl+K** 和 **U** 来删除标记。

如果只选择了行的一部分，在语言允许的情况下，EmEditor 会将标记放在这一部分的两侧。

## 如果命令不可用

EmEditor 使用配置中的注释标记，例如 `//` 或 `#`。

- 检查是否选择了正确的[配置](../customize/config_select)。
- 要自行设置标记，请打开属性的 [**高亮 (2)** 页面](../../dlg/properties/highlight2/index)，然后指定 **行注释**，或 **开始** 和 **结束**。

## 另请参阅

- [更改缩进](edit_tab)
- [使用代码完成和其他源代码辅助功能](../customize/usage_language_server)
- [查找配对的括号和标签](edit_bracket)
