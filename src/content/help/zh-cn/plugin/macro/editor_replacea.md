# Editor\_ReplaceA

替换一个 ANSI 字符串。此内联函数已过时。较新的插件应改用 Editor\_FindReplace 内联函数。你能直接用该内联函数或明确地发送
[EE\_REPLACEA](../message/ee_replacea) 消息。

```cpp
int Editor_ReplaceA( HWND hwnd, UINT nFlags, LPCSTR szFindReplace );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nFlags`

你能指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_CASE | 区分大小写。 |
| FLAG\_FIND\_EMBEDDED\_NL | 匹配 CSV 文档中的嵌入式换行符，不匹配其他换行符。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。 |
| FLAG\_FIND\_NO\_PROMPT | 即使没有找到字符串，也不显示对话框。 |
| FLAG\_FIND\_ONLY\_WORD | 匹配整个单词。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一个框架窗口中搜索所有打开的文档。 |
| FLAG\_FIND\_REG\_EXP | 使用正则表达式。 |
| FLAG\_FIND\_SAVE\_HISTORY | 为重复搜索保存搜索过的字符串。 |
| FLAG\_REPLACE\_ALL | 替换所有匹配结果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 当与 FLAG\_REPLACE\_ALL 一起指定时，仅在选区中替换。 |

`szFindReplace`

指定一个要搜索的字符串和一个用来替换的字符串。你必须按照先指定要搜索的字符串，然后指定用来替换的字符串这个顺序，另外，两者之间必须插入空字符 ('\\0')。这些字符串会用与文档编码对应的 ANSI 代码页转换为 Unicode。如果编码是 Unicode（包括 UTF-8），则使用系统 ANSI 代码页。

## 返回值

如果消息成功，返回值不是零。如果消息不成功，返回值是零。如果指定了 FLAG\_REPLACE\_ALL，返回值是替换的次数；如果未找到字符串，返回值是零；如果发生错误，返回值是 -1。在快速查看模式下，消息始终失败。请改用 [EE\_FIND\_REPLACE](../message/ee_find_replace) 消息。
