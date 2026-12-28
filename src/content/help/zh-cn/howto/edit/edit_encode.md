# 编码或解码文本

EmEditor 可以在文本与 Base64、URL 的百分号编码等格式之间进行转换。

1. 选择文本。
2. 在 **转换** 菜单上选择 **编码/解码所选内容**，然后选择命令。

| 格式 | 示例 | 编码 | 解码 |
| --- | --- | --- | --- |
| Base64 | `Q2Fmw6k=` | [**将纯文本转换为 Base64 (UTF-8)**](../../cmd/convert/encode_base64_utf8) | [**将 Base64 转换为纯文本(UTF-8)**](../../cmd/convert/decode_base64_utf8) |
| 百分号编码 | `Caf%C3%A9` | [**将 Unicode 转换为百分号编码(UTF-8)**](../../cmd/convert/encode_percent_utf8) | [**将百分号编码字符转换为 Unicode (UTF-8)**](../../cmd/convert/decode_percent_utf8) |
| HTML/XML 字符引用 | `Caf&#233;` | [**将 Unicode 转换为 HTML/XML 数字字符引用**](../../cmd/convert/encode_html_char_ref) | [**将 HTML/XML 字符引用转换为 Unicode**](../../cmd/convert/decode_html_char_ref) |
| 通用字符名称 | `Caf\u00E9` | [**将 Unicode 转换为通用字符名称**](../../cmd/convert/encode_ucn) | [**将通用字符名称转换为 Unicode**](../../cmd/convert/decode_ucn) |

如果没有选择文本，EmEditor 会询问是否转换整个文档。

## 在 Markdown、HTML 和纯文本之间转换

在同一菜单中选择 [**Markdown 转 HTML**](../../cmd/convert/markdown_to_html)、[**HTML 转 Markdown**](../../cmd/convert/html_to_markdown)、[**Markdown 转纯文本**](../../cmd/convert/markdown_to_text) 或 [**HTML 转纯文本**](../../cmd/convert/html_to_text)。{{pro}}

## 如果两个字符串看起来相同但不匹配

Unicode 可以用两种方式表示同一个字符。例如，“é”可以是一个字符，也可以是“e”加上一个重音符号。要统一使用同一种方式，请选择文本，然后在同一菜单中选择 [**Unicode 规范化形式 C（规范组合）**](../../cmd/convert/unicode_norm_fc)。

## 另请参阅

- [更改文件的编码](../file/file_encoding)
- [查看字符的代码](../view/view_watch)
- [编辑 HTML](edit_html)
