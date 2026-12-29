# 名称、图标和菜单文本 (教程)

类的 `enum` 中的常数告诉 EmEditor 如何显示该插件。有关完整列表，请参阅[所需的成员变量](../member_variables/index)。 {{win}}

## 文本

这些文本是资源文件中的字符串。你可以在所有位置使用同一个字符串，也可以为每个位置使用不同的字符串：

| 常数 | 文本显示的位置 |
| --- | --- |
| `_IDS_NAME` | **自定义插件** 对话框的列表 |
| `_IDS_MENU` | **插件** 菜单 |
| `_IDS_STATUS` | 状态栏，以及工具栏按钮的工具提示 |
| `_IDS_VER` | **自定义插件** 对话框中的版本 |

用于 `_IDS_STATUS` 的字符串可以分为两部分，中间用 `\n` 隔开。第一部分用于状态栏，第二部分用于工具提示：

```
STRINGTABLE
BEGIN
	IDS_NAME     "Word Marker"
	IDS_MENU     "&Mark Words"
	IDS_STATUS   "Marks the words of a list in the text.\nMark Words"
	IDS_VERSION  "1.2"
END
```

菜单文本中的 `&` 会给下一个字母加上下划线。用户可以按该字母键来选择命令。

## 图标

以 `_IDB_` 开头的常数是用于工具栏的图片。图片有 16 x 16 像素和 24 x 24 像素两种大小，并分别用于正常、突出显示和禁用状态。所有常数可以使用同一张图片，如[你的第一个插件 (教程)](first_plugin)所示。`_MASK_TRUE_COLOR` 的颜色会变为透明。

如果图片没有显示，请用“画图”将其重新保存为 24 位位图。

## 选中标记

可以打开和关闭的插件（例如带有分栏的插件）可以显示其状态。请在 `QueryStatus` 中设置 `*pbChecked`。如果 `QueryStatus` 返回 FALSE，该插件会显示为灰色：

```cpp
BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return Editor_GetSelTypeEx( hwndView, 0 ) != SEL_TYPE_NONE;   // 仅在选择了文本时可用
}
```

EmEditor 会频繁调用此函数，因此它必须很快。如果状态因 EmEditor 不知道的原因而改变，请调用 [`Editor_UpdateToolbar`](../macro/editor_updatetoolbar)。

## 另请参阅

- [多种语言的文本 (教程)](localized)
- [导出函数](../exports/index)
