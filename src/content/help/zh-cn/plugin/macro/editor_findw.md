# Editor\_FindW

搜索一个 Unicode 字符串。此内联函数已过时。较新的插件应改用 Editor\_FindReplace 内联函数。你能直接用该内联函数或明确地发送
[EE\_FINDW](../message/ee_findw) 消息。

```cpp
int Editor_FindW( HWND hwnd, UINT nFlags, LPCWSTR szFind );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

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
| FLAG\_FIND\_EXTRACT | 将匹配的行提取到新文档中。 |
| FLAG\_FIND\_FILTER | 显示筛选工具栏，并且只显示与指定字符串匹配的行。如果指定了此标志，则不能同时指定 FLAG\_FIND\_AROUND、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_COUNT、FLAG\_FIND\_EXTRACT、FLAG\_FIND\_NEXT、FLAG\_FIND\_OPEN\_DOC、FLAG\_FIND\_NO\_PROMPT、FLAG\_FIND\_SEL\_ONLY、FLAG\_FIND\_SAVE\_HISTORY 或 FLAG\_FIND\_SELECT\_ALL 标志。 |
| FLAG\_FIND\_NEGATIVE | 显示筛选工具栏并排除与指定字符串匹配的行。此标志必须与 FLAG\_FIND\_FILTER 标志一起指定。 |
| FLAG\_FIND\_NEXT | 从光标处往下搜索字符串。如果没有设置该标志，则往上搜索字符串。 |
| FLAG\_FIND\_NO\_PROMPT | 禁止显示对话框即使没有找到任何字符串。 |
| FLAG\_FIND\_ONLY\_WORD | 匹配整个单词。 |
| FLAG\_FIND\_OPEN\_DOC | 搜索同一框架窗口中所有打开的文档。 |
| FLAG\_FIND\_REG\_EXP | 使用正则表达式。 |
| FLAG\_FIND\_SAVE\_HISTORY | 为重复搜索保存搜索过的字符串。 |
| FLAG\_FIND\_SELECT\_ALL | 选择所有匹配的字符串。 |
| FLAG\_FIND\_SEL\_ONLY | 仅在选区内搜索。 |

`szFind`

指定一个要搜索的字符串。

## 返回值

如果消息成功，返回值为非零值。如果消息不成功，返回值为零。
