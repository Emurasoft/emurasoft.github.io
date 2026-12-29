# Editor\_OverwriteW

把一个 Unicode 字符串插入到当前光标位置处。这会改写已存在的字符串。你能直接用该内联函数或明确地发送
[EE\_INSERT\_STRINGW](../message/ee_insert_stringw)
消息。

光标后面与字符串字符数相同的字符会被改写，最多到行尾。如果选择了文本，则先删除所选文本，然后改写其后面的字符。垂直选区和多个选区只会被替换。

```cpp
void Editor_OverwriteW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szString`

指定要插入的字符串。

`bKeepDestReturnType`

指定保持目标换行方式（仅 CR，仅 LF，或 CR 和 LF）。当该参数被省略时，EmEditor 会保持在 szString 参数中指定的换行方式。

## 返回值

不使用返回值。

## 示例

下面的示例用 `[x]` 覆盖光标处的字符。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OverwriteW( hwndView, L"[x]" );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

bKeepDestReturnType 标志支持 EmEditor 7.00 或之后的版本。
