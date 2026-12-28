# 为宏创建工具栏按钮 (教程)

[宏工具栏](../../cmd/view/show_macros_bar)为 **我的宏** 中的每个宏显示一个按钮。 只需在宏的开头写上几行，就可以决定按钮的外观：

```javascript
#title = "删除空格"
#tooltip = "删除行末的空格"
#icon = "trim.ico"
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

- [`#title`](../directive/title) 是按钮上的文本。如果指定空字符串，按钮上就只显示图标。
- [`#tooltip`](../directive/tooltip) 是鼠标指针停在按钮上时显示的文本。
- [`#icon`](../directive/icon) 是宏所在文件夹中的图标文件。

这些行必须是宏最前面的几行。请不要在它们上方写注释。

## 显示按钮

1. 将宏添加到[**我的宏**](../../dlg/macro_customize/my_macros/index)。
2. 显示宏工具栏。请参阅[自定义工具栏](../../howto/view/view_toolbar)。

## 显示宏处于打开状态

如果宏用于打开和关闭某个命令，按钮可以显示该命令的状态。请在 [`#status`](../directive/status) 后面写上命令的 ID：

```javascript
#status = 3979
#title = "自动复制"
editor.ExecuteCommandByID( 3979 );
```
