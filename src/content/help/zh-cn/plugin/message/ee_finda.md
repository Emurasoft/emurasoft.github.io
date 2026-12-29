# EE\_FINDA

搜索一个 ANSI 字符串。该消息已过时。较新的插件应改用 EE\_FIND\_REPLACE 消息。你能明确地发送该消息或用
[Editor\_FindA](../macro/editor_finda) 内联函数。

```cpp
EE_FINDA
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCSTR) szFind;
```

## 参数

`nFlags`

你能指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移动到文本的开始/结束处。 |
| FLAG\_FIND\_BOOKMARK | 在有匹配的字符串的行上设置书签。 |
| FLAG\_FIND\_CASE | 区分大小写。 |
| FLAG\_FIND\_COUNT | 计算匹配字符串的出现次数。 |
| FLAG\_FIND\_EMBEDDED\_NL | 匹配 CSV 文档中的嵌入式换行符，不匹配其他换行符。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。 |
| FLAG\_FIND\_EXTRACT | 把匹配的行提取到一个新文档中。支持 Version 14.6 或之后的版本。 |
| FLAG\_FIND\_NEXT | 从光标处往下搜索字符串。如果没有设置该标志，则往上搜索字符串。 |
| FLAG\_FIND\_NO\_PROMPT | 即使没有找到任何字符串，也不显示对话框。 |
| FLAG\_FIND\_ONLY\_WORD | 匹配整个单词。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一个框架窗口中搜索所有打开的文档。 |
| FLAG\_FIND\_REG\_EXP | 使用正则表达式。 |
| FLAG\_FIND\_SAVE\_HISTORY | 为重复搜索保存搜索过的字符串。 |
| FLAG\_FIND\_SELECT\_ALL | 选择所有匹配的字符串。 |
| FLAG\_FIND\_SEL\_ONLY | 仅在选区内搜索。支持 Version 14.6 或之后的版本。 |

`szFind`

指定一个要搜索的字符串。该字符串会用与文档编码对应的 ANSI 代码页转换为 Unicode。如果编码是 Unicode（包括 UTF-8），则使用系统 ANSI 代码页。

## 返回值

如果找到搜索的字符串，返回 1；如果没有找到，返回 0。但是，如果指定了 FLAG\_FIND\_COUNT，FLAG\_FIND\_BOOKMARK，FLAG\_FIND\_SELECT\_ALL 或 FLAG\_FIND\_EXTRACT 标志，返回值是文档中匹配字符串的出现次数。不过，如果从光标位置往指定方向没有找到搜索的字符串，即使在文档的其余部分找到匹配的字符串，返回值也是 0。
