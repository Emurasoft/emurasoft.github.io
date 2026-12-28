# 支持的文件类型

EmEditor 可以打开任何文本文件，例如 `.txt`、`.log`、`.csv`、`.html` 和源代码，文件大小最大可达 16 TB。

## 编码

EmEditor 支持 UTF-8、UTF-16LE、UTF-16BE、UTF-7，以及计算机上可用的所有其他编码，例如西欧语言、日语 (Shift-JIS)、简体中文 (GBK) 和韩语。要更改编码列表，请参阅[定义编码](../customize/usage_code_page)。

## 换行符

文件可以使用 CR+LF (Windows)、LF（Linux 和 macOS）或 CR。一个文件中也可以有多种换行符。

## 二进制文件

要查看非文本文件，请在 **文件** 菜单上选择 **重新载入**，然后选择 [**二进制(十六进制视图)**](../../cmd/file/file_reload_hex) 或 [**二进制(ASCII视图)**](../../cmd/file/file_reload_binary)。要查找或更改字节，请参阅[查看或编辑二进制文件](file_binary)。

EmEditor 不能显示 Word、Excel 或 PDF 文件的内容。

## 注意

- 如果以文本形式打开包含[空字符](../../glossary/nullcharacter)的文件，EmEditor 会将空字符替换为空格。如果在属性的 [**文件** 页面](../../dlg/properties/file/index)上勾选了 **如果发现空字符时进行提示**，EmEditor 会就此发出警告。要保留空字符，请以二进制视图打开文件。
- 如果某些字符显示为方框，请选择支持该语言的[字体](../view/view_font)。
- 在从右到左书写的语言（例如阿拉伯语和希伯来语）中，光标的移动方式可能会出乎意料。

## 另请参阅

- [更改文件的编码](file_encoding)
- [以快速查看模式打开和编辑超大文件](file_fast_view)
- [查看或编辑二进制文件](file_binary)
