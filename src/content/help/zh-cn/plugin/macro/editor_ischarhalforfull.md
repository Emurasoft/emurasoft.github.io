# Editor\_IsCharHalfOrFull

判断以（1）UTF-16字符值或（2）标量值表示的指定字符是半角还是全角字符。（3）它也可以计算指定字符串的总宽度。你能直接用该内联函数或明确地发送
[EE\_IS\_CHAR\_HALF\_OR\_FULL](../message/ee_is_char_half_or_full) 消息。

```cpp
(1) int Editor_IsCharHalfOrFull( HWND hwnd, WCHAR ch );
(2) int Editor_IsCharHalfOrFull( HWND hwnd, UINT nScalar );
(3) INT_PTR Editor_IsCharHalfOrFull( HWND hwnd, LPCWSTR pStr, INT_PTR cchStr );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`ch`

（1）表示为 UTF-16 字符值的要查询的 Unicode 字符。

`nScalar`

(2) 表示为标量值的要查询的 Unicode 字符。

`pStr`

(3) 要查询的 UTF-16 字符串。制表符计为 1。

`cchStr`

(3) 要查询的字符串的长度，以 UTF-16 字符数为单位。

## 返回值

(1) 如果 `ch` 是半角字符，返回 1；如果 `ch` 是全角字符，或者是高位或低位代理项字符，返回 2。如果指定的字符不会使字符位置前进，它可能会返回 0。

(2) 如果 `nScalar` 是半角字符，返回 1；如果 `nScalar` 是全角字符，返回 2。如果指定的字符不会使字符位置前进，它可能会返回 0。

(3) 返回指定字符串和长度的总宽度数。

## 示例

下面的示例显示光标处字符的宽度。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	if( (UINT_PTR)pt.x + 1 >= gli.cch )  return;   // 行尾，或行尾之后（虚拟空间）

	WCHAR sz[80];
	swprintf_s( sz, L"The width is %d.", Editor_IsCharHalfOrFull( hwndView, buf[pt.x] ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
