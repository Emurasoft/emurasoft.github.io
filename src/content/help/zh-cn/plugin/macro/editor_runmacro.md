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
| MACRO\_SYNC\_ONLY | 同步执行宏。 |

`nDefMacroLang`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 该宏是 JScript。 |
| MACRO\_LANG\_V8 | 该宏是 V8。 |
| MACRO\_LANG\_VBSCRIPT | 该宏是 VBScript。 |
| MACRO\_LANG\_UNKNOWN | 该宏语言未知。 |

`pszMacroFile`

指定你想要运行的宏文件的路径以及名称。

`pszText`

在内存上指定你想要运行的一段宏文本。

`pptOrgPos`

指定宏的原始位置。

`pptCodePos`

指定宏的代码位置。

`pptErrorPos`

接收宏的错误位置。

`phstrResult`

接收宏返回的输出字符串的句柄。在调用此函数之前，请将该变量初始化为 NULL。调用方负责使用 GlobalFree 函数来释放该句柄。

## 返回值

返回值是下列值之一。

| 值 | 含义 |
| --- | --- |
| S\_OK | 成功。 |
| S\_FALSE | 存在一个宏错误，如语法错误。 |
| S\_EDIT\_TEMP | 存在一个宏错误，但无法打开源代码来编辑因为源代码不是一个文本文件。调用方应当用被按照 pptErrorPos 参数提供的信息设置的光标位置来打开源文件。 |
| E\_FAIL | 存在一个严重错误。 |

## 示例

下面的示例运行一个对文档的行进行排序的 V8 宏。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( \"\\r\\n\" );\r\n"
		L"document.selection.Text = lines.sort().join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
