# Editor\_InsertW

把一个 Unicode 字符串插入到当前光标位置处。取决于当前属性，这可能会改写已存在的字符串。你能直接用该内联函数或明确地发送
[EE\_INSERT\_STRINGW](../message/ee_insert_stringw)
消息。

```cpp
void Editor_InsertW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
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

下面的示例在光标处插入今天的日期。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szDate[80];
	GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, szDate, _countof( szDate ), NULL );
	Editor_InsertW( hwndView, szDate );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

bKeepDestReturnType 标志在 EmEditor 7.00 或之后的版本上支持。
