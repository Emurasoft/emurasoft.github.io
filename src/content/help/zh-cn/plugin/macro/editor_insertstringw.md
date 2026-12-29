# Editor\_InsertStringW

把一个 Unicode 字符串插入到当前光标位置处。取决于当前属性，这可能会改写已存在的字符串。你能直接用该内联函数或明确地发送 [EE\_INSERT\_STRINGW](../message/ee_insert_stringw) 消息。

```cpp
void Editor_InsertStringW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szString`

指定要插入的字符串。

`bKeepDestReturnType`

指定保持目标换行方式（仅 CR，仅 LF 或 CR 以及 LF）。当该参数被省略时，EmEditor 会保持在 szString 参数中指定的换行方式。

## 返回值

不使用返回值。

## 示例

下面的示例在所选文本的两侧加上双引号。在改写模式下，选区后面的字符也会被改写。要始终插入文本，请使用 [Editor\_InsertW](editor_insertw)。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 没有选择任何内容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const std::wstring str = std::wstring( L"\"" ) + buf.data() + L"\"";
	Editor_InsertStringW( hwndView, str.c_str() );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
