# Editor\_ReplaceW

替换一个 Unicode 字符串。此内联函数已过时。较新的插件应改用 Editor\_FindReplace 内联函数。你能直接用该内联函数或明确地发送
[EE\_REPLACEW](../message/ee_replacew) 消息。

```cpp
int Editor_ReplaceW( HWND hwnd, UINT nFlags, LPCWSTR szFindReplace );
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

指定一个要搜索的字符串和一个用来替换的字符串。你必须按照先指定要搜索的字符串，然后指定用来替换的字符串这个顺序，另外，两者之间必须插入空字符 ('\\0')。

## 返回值

如果消息成功，返回值不是零。如果消息不成功，返回值是零。如果指定了 FLAG\_REPLACE\_ALL，返回值是替换的次数；如果未找到字符串，返回值是零；如果发生错误，返回值是 -1。在快速查看模式下，消息始终失败。请改用 [EE\_FIND\_REPLACE](../message/ee_find_replace) 消息。

## 示例

下面的示例将所有 `colour` 替换为 `color`。要查找的字符串与替换为的字符串之间用空字符分隔。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ReplaceW( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"colour\0color" );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
