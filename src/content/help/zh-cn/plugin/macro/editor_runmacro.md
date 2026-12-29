# Editor\_RunMacro

运行一个宏。你能直接用该内联函数或明确地发送 [EE\_RUN\_MACRO](../message/ee_run_macro)
消息。

```cpp
HRESULT Editor_RunMacro( HWND hwnd, UINT nFlags, UINT nDefMacroLang, LPCWSTR pszMacroFile, LPCWSTR pszText, const POINT_PTR* pptOrgPos, const POINT_PTR* pptCodePos, POINT_PTR* pptErrorPos, HGLOBAL* phstrResult );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nFlags`

指定下列值之一，可以与 MACRO\_SYNC\_ONLY 组合。

| 值 | 含义 |
| --- | --- |
| RUN\_FILE | pszMacroFile 参数有效。 |
| RUN\_TEXT | pszText 参数有效。 |
| MACRO\_SYNC\_ONLY | 同步执行宏。支持 Version 22.2 或之后的版本。 |

`nDefMacroLang`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 该宏是 JScript。 |
| MACRO\_LANG\_V8 | 该宏是 V8。支持 Version 22.1 或之后的版本。 |
| MACRO\_LANG\_VBSCRIPT | 该宏是 VBScript。 |
| MACRO\_LANG\_UNKNOWN | 该宏语言未知。 |

`pszMacroFile`

指定你想要运行的宏文件的路径以及名称。

`pszText`

指定你想要运行的内存中的宏文本。

`pptOrgPos`

指定宏通过其 `Interface` 对象的 `x` 和 `y` 属性读取的位置（从零开始）。宏获取的值从 1 开始。如果不需要，请指定 NULL。

`pptCodePos`

指定宏文本在你的文档中的位置（从零开始）。EmEditor 会将其与错误的位置相加。如果该文本不是文档的一部分，请指定 NULL。

`pptErrorPos`

如果返回值是 S\_EDIT\_TEMP，则接收错误的位置（从零开始）。否则，两个成员都会设置为 -1。此参数可以为 NULL。

`phstrResult`

接收宏返回的输出字符串的句柄。在调用此函数之前，请将该变量初始化为 NULL。调用方负责使用 GlobalFree 函数来释放该句柄。

## 返回值

返回值是下列值之一。

| 值 | 含义 |
| --- | --- |
| S\_OK | 宏已运行。如果宏中发生错误，EmEditor 会在对话框中显示该错误，返回值也是 S\_OK。 |
| S\_ASYNC | 宏已启动，但尚未结束。只有在未指定 MACRO\_SYNC\_ONLY 时才会返回此值。 |
| S\_EDIT\_TEMP | 发生了宏错误，并且用户在对话框中单击了 **编辑**，但源代码不在文本文件中。调用方应当打开源文件，并按照 pptErrorPos 参数提供的信息设置光标位置。 |
| E\_FAIL 或其他负值 | 无法运行宏。 |

请使用 FAILED( hr ) 判断是否无法运行宏。如果未指定 MACRO\_SYNC\_ONLY，函数可能会在宏结束之前返回。此时，返回值可能是 S\_ASYNC，并且不会返回错误位置和输出字符串。

## 示例

下面的示例运行一个对文档的行进行排序的 V8 宏。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // 文本以换行符结尾
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
