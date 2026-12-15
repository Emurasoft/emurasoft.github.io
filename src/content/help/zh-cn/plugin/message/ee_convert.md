# EE\_CONVERT

转换字符。你能明确地发送该消息。
[Editor\_Convert](../macro/editor_convert) 内联函数发送的是 [EE\_CONVERT\_EX](ee_convert_ex) 消息。

```cpp
EE_CONVERT
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szChars;
```

## 参数

`nFlags`

你能指定下列数值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 转换为小写字符。 |
| FLAG\_MAKE\_UPPER | 转换为大写字符。 |
| FLAG\_HAN\_TO\_ZEN | 转换为全角字符。 |
| FLAG\_ZEN\_TO\_HAN | 转换为半角字符。 |
| FLAG\_CAPITALIZE | 每一个单词的首字母大写。 |
| FLAG\_MAKE\_LOWER\_L | 转换为小写字符（与区域设置相关）。 |
| FLAG\_MAKE\_UPPER\_L | 转换为大写字符（与区域设置相关）。 |
| FLAG\_CAPITALIZE\_L | 将每个单词的首字母大写（与区域设置相关）。 |
| FLAG\_NORM\_FORM\_C | 规范化为规范化形式 C。 |
| FLAG\_NORM\_FORM\_D | 规范化为规范化形式 D。 |
| FLAG\_NORM\_FORM\_KC | 规范化为规范化形式 KC。 |
| FLAG\_NORM\_FORM\_KD | 规范化为规范化形式 KD。 |
| FLAG\_TRIM\_RIGHT | 删除行尾的空白。 |
| FLAG\_TRIM\_LEFT | 删除行首的空白。 |
| FLAG\_INDENT | 缩进行。 |
| FLAG\_UNINDENT | 取消缩进行。 |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | 编码为 HTML 字符引用。 |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | 编码为 HTML 字符实体引用。 |
| FLAG\_DECODE\_HTML\_CHAR\_REF | 解码 HTML 字符引用。 |
| FLAG\_ENCODE\_UCN | 编码为通用字符名称 (UCN)。 |
| FLAG\_DECODE\_UCN | 解码通用字符名称 (UCN)。 |
| FLAG\_ENCODE\_PERCENT | 用百分号编码进行编码。 |
| FLAG\_ENCODE\_PERCENT\_UTF8 | 用百分号编码进行编码 (UTF-8)。 |
| FLAG\_DECODE\_PERCENT | 解码百分号编码。 |
| FLAG\_DECODE\_PERCENT\_UTF8 | 解码百分号编码 (UTF-8)。 |
| FLAG\_ENCODE\_BASE64 | 用 Base64 进行编码。 |
| FLAG\_ENCODE\_BASE64\_UTF8 | 用 Base64 进行编码 (UTF-8)。 |
| FLAG\_DECODE\_BASE64 | 解码 Base64。 |
| FLAG\_DECODE\_BASE64\_UTF8 | 解码 Base64 (UTF-8)。 |
| FLAG\_DECODE\_MIME\_BASE64 | 解码 MIME Base64。 |
| FLAG\_MARKDOWN\_TO\_HTML | 将 Markdown 转换为 HTML。 |
| FLAG\_HTML\_TO\_MARKDOWN | 将 HTML 转换为 Markdown。 |
| FLAG\_MARKDOWN\_TO\_TEXT | 将 Markdown 转换为纯文本。 |
| FLAG\_HTML\_TO\_TEXT | 将 HTML 转换为纯文本。 |
| FLAG\_CONVERT\_SELECT\_ALL | 转换整个文本。如果没有设置该标志，EE\_CONVERT 仅转换选区内的字符。 |
| FLAG\_CONVERT\_KATA | 转换片假名。 |
| FLAG\_CONVERT\_ALPHANUMERIC | 转换字母和数字字符。 |
| FLAG\_CONVERT\_MARK | 转换标记。 |
| FLAG\_CONVERT\_SPACE | 转换空格。 |
| FLAG\_CONVERT\_KANA\_MARK | 转换假名标记。 |
| FLAG\_CONVERT\_CUSTOM | 当指定 FLAG\_HAN\_TO\_ZEN 或 FLAG\_ZEN\_TO\_HAN 时，szChars 参数指定应转换哪些单个字符。如果指定了此值，则还必须指定 szChars 参数，并忽略 FLAG\_CONVERT\_KATA，FLAG\_CONVERT\_ALPHANUMERIC，FLAG\_CONVERT\_MARK，FLAG\_CONVERT\_SPACE，FLAG\_CONVERT\_KANA\_MARK 的值。 |
| FLAG\_JAPANESE\_YEN | 将 U+005C（反斜线号）转换为 U+FFE5（全角日元标记），反之亦然。 |
| FLAG\_KOREAN\_WON | 将 U+005C（反斜线号）转换为 U+FFE6（全角韩元标记），反之亦然。 |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | 将 U+0027（撇号）转换为 U+2019（右单引号），反之亦然。 |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | 将 U+0022（引号）转换为 U+201D（右双引号），反之亦然。 |

`szChars`

如果指定了 FLAG\_CONVERT\_CUSTOM，则可以设置要转换的单个全角字符的组合。 如果不使用，请将此参数设置为 NULL。

## 返回值

如果消息成功，返回值为非零值。如果该消息不成功，返回值为零。
