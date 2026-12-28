# 查找 CSV、JSON 和其他文件中的错误

EmEditor 可以检查文件的语法，并显示错误所在的位置。例如，它可以找出 CSV 文件中缺少的引号，或 JSON 文件中缺少的逗号。{{pro}}

在 **查看** 菜单上选择 [**语法检查器**](../../cmd/view/toggle_validation_bar)。错误会显示在列表中。要转到某个错误，请双击它。

更改文档后，如果要再次检查，请在 **工具** 菜单上选择 [**所有命令**](../../cmd/tools/all_commands)，然后选择 **编辑** \> [**语法检查**](../../cmd/edit/csv_validate)。

## 如果没有检查文件

1. 在 **工具** 菜单上选择 [**当前配置属性**](../../cmd/tools/customize)，然后打开 [**语法检查** 页面](../../dlg/properties/validation/index)。
2. 勾选 **启用语法检查**。
3. 在 **文档类型** 列表中，选择文件的类型，例如 **JSON**，然后点击 **确定**。

只有在 [CSV 模式](edit_csv)下才会检查 CSV 文件。EmEditor for Mac 可以检查 CSV、JSON 和 XML 文件。

EmEditor 会在每个错误下方显示红色波浪线。要查看错误信息，请将鼠标指向它。

## 自动显示列表

在同一页面的 **显示列表** 列表中，选择 **仅在检测到错误时**。之后，打开有错误的文件时，列表就会出现。

## 另请参阅

- [查看和编辑 CSV 文件](edit_csv)
- [格式化 JSON 和其他源代码](edit_format)
- [使用代码完成和其他源代码辅助功能](../customize/usage_language_server)
