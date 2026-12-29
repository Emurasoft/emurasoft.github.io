# STRING\_BUF

用于 [EE\_INFO 消息](../message/ee_info) 中。

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## 成员

`pBuf`

指定用于检索字符串的缓冲区。

`cchBuf`

指定以字符为单位的缓冲区大小。

## 示例

发送消息之前，请设置 `pBuf` 和 `cchBuf`。缓冲区必须足够容纳整个路径。使用 EI\_GET\_FILE\_NAME\_EX 时，EmEditor 不会返回所需的大小，因此请使用 32768 个字符的缓冲区。使用 EI\_GET\_TITLE 时，请先将 lParam 设置为 0 发送消息，以检索所需的大小。下面的示例在状态栏上显示文档的路径。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> buf( 32768 );   // 也可以获取比 MAX_PATH 更长的路径
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	Editor_SetStatusW( hwndView, buf.data() );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional Version 20.6 或之后的版本。
