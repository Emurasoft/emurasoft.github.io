# 运行宏文件

你可以自己编写宏，也可以使用他人编写的宏。宏文件的扩展名为 `.jsee` 或 `.vbee`。{{pro}}

请只运行你信任的宏。宏可以更改你的文件。

1. 在 **宏** 菜单上选择 [**选择**](../../cmd/macros/macro_select)，然后选择文件。
2. 在同一菜单上选择 [**运行**](../../cmd/macros/quick_macro_run)，或按 **Ctrl+Shift+P**（Mac 上为 **⌃⇧P**）。

如果宏已在 EmEditor 中打开，请选择 [**设为当前宏**](../../cmd/macros/macro_select_this)，以代替第一步。

要运行从网页或 AI 复制的宏，请在 **宏** 菜单上选择 [**从剪贴板运行**](../../cmd/macros/macro_run_clipboard)。

如果宏一直没有结束，请在同一菜单上选择 [**停止**](../../cmd/macros/macro_stop)。

## 在菜单上显示宏

1. 在 **宏** 菜单上选择 [**自定义**](../../cmd/macros/customize_macro)，然后打开 [**我的宏** 页面](../../dlg/macro_customize/my_macros/index)。
2. 点击 **添加**，然后选择文件。
3. 点击 **确定**。

之后，你可以从 **宏** 菜单运行每个宏，或为其[分配键盘快捷键](../customize/usage_keyboard)。

## 自动运行宏

在 **我的宏** 页面上选择宏，勾选 **在发生事件时运行**，然后点击 **事件**。例如，可以在每次打开文件时运行宏。

你也可以使用 `/mf` [命令行选项](../file/file_commandline)来运行宏。

## 另请参阅

- [录制或运行宏](macro_record)
- [宏参考](../../macro/index)
- [Mac 上的宏](../mac/mac_macros)
- [编写宏](macro_write)
