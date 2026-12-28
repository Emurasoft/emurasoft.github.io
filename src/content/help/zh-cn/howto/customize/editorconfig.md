# 使用项目的设置 (EditorConfig)

项目中可以包含一个名为 `.editorconfig` 的文件。该文件定义缩进等设置，使参与项目的所有人都使用相同的设置。EmEditor 会自动读取此文件。{{pro}}

例如，以下文件为所有文件设置四个空格的缩进，并为 Makefile 设置制表符：

```ini
root = true

[*]
indent_style = space
indent_size = 4
charset = utf-8
trim_trailing_whitespace = true

[Makefile]
indent_style = tab
```

1. 在项目的顶层文件夹中，创建名为 `.editorconfig` 的文件。
2. 输入设置，然后保存文件。
3. 打开项目中的文件。

使用 `.editorconfig` 文件时，EmEditor 会通知你。此文件的设置优先于配置的设置。

在 Mac 上，EmEditor 需要你的许可才能读取该文件夹。请在 **文件** 菜单上选择 **允许此文件夹中的 .editorconfig**。

## 关闭此功能

1. 在 **工具** 菜单上选择 [**自定义**](../../cmd/tools/common_settings)，然后打开 [**编辑** 页面](../../dlg/customize/edit/index)。
2. 取消勾选 **使用 .editorconfig**，然后点击 **确定**。

## 另请参阅

- [EditorConfig](https://editorconfig.org/)
- [更改缩进](../edit/edit_tab)
- [更改文件的编码](../file/file_encoding)
