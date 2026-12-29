# 编码和换行符 (教程)

在插件中，文本始终是 UTF-16。只有在 EmEditor 打开或保存文件时，才会使用文档的编码。 {{win}}

## 更改文档的编码

下面的示例将文档保存为不带签名的 UTF-8。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_ENCODE, CODEPAGE_UTF8 );
	Editor_Info( hwndView, EI_SET_SIGNATURE, FALSE );
	Editor_SetModified( hwndView, TRUE );   // 未修改的文档不会被保存
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

`EI_GET_ENCODE` 返回当前的编码。[编码常数](../const/encoding)列出了这些值。要以特定的编码打开文件，请参阅[处理文档和文件 (教程)](documents)。

## 检查是否可以保存所有字符

Windows-1252 或 Shift-JIS 等编码只包含所有字符中的一部分。函数 `CanSave` 用于检查字符串。它不适用于使用转义序列的编码，例如 ISO-2022-JP (50220)，因为 Windows 无法报告这些编码中缺少的字符。

```cpp
static bool CanSave( UINT nCP, const std::wstring& str )
{
	if( str.empty() || nCP == 54936 )  return true;   // GB18030 包含所有字符
	if( nCP == CODEPAGE_ANSI )  nCP = GetACP();   // 系统默认编码
	if( nCP == CODEPAGE_UTF8 || nCP == CODEPAGE_UTF7 || nCP == CODEPAGE_UTF16LE || nCP == CODEPAGE_UTF16BE )  return true;   // 支持所有字符
	BOOL bUsed = FALSE;
	const int cb = WideCharToMultiByte( nCP, WC_NO_BEST_FIT_CHARS, str.c_str(), (int)str.length(), NULL, 0, NULL, &bUsed );
	return cb > 0 && !bUsed;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%d %d %d", CanSave( 1252, L"\u20ac" ), CanSave( 1252, L"\u3042" ), CanSave( 932, L"\u3042" ) );
	Editor_SetStatusW( hwndView, sz );
}
```

此示例显示 `1 0 1`：Windows-1252 包含欧元符号，但不包含日语字符，而 Shift-JIS 包含日语字符。

## 将字符串转换为 UTF-8

如果你自己写入文件，或者将文本发送到服务器，通常需要使用 UTF-8。

```cpp
// 将文本转换为 UTF-8，例如用于写入文件或发送到服务器。
static std::string ToUtf8( const std::wstring& str )
{
	const int cb = WideCharToMultiByte( CP_UTF8, 0, str.c_str(), (int)str.length(), NULL, 0, NULL, NULL );
	std::string s( cb, 0 );
	WideCharToMultiByte( CP_UTF8, 0, str.c_str(), (int)str.length(), s.data(), cb, NULL, NULL );
	return s;
}

static std::wstring FromUtf8( const std::string& s )
{
	const int cch = MultiByteToWideChar( CP_UTF8, 0, s.c_str(), (int)s.length(), NULL, 0 );
	std::wstring str( cch, 0 );
	MultiByteToWideChar( CP_UTF8, 0, s.c_str(), (int)s.length(), str.data(), cch );
	return str;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::string s = ToUtf8( GetLine( hwndView, 0 ) );
	WCHAR sz[80];
	swprintf_s( sz, L"The first line has %Iu bytes in UTF-8.", s.length() );
	Editor_SetStatusW( hwndView, sz );
}
```

## 更改换行符

`EI_GET_NEWLINE_CODE` 返回 `FLAG_CR_AND_LF`、`FLAG_CR_ONLY`、`FLAG_LF_ONLY` 或 `FLAG_NEWLINE_MIXED`。下面的示例将所有换行符更改为 LF。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT | FLAG_FIND_SEPARATE_CRLF, L"\\r\\n|\\r", L"\\n", NULL, NULL );
}
```

必须使用 `FLAG_FIND_SEPARATE_CRLF`。如果没有该标志，EmEditor 会将 CR 和 LF 一起视为一个换行符，搜索 `\r` 时就找不到任何内容。

## 另请参阅

- [处理文档和文件 (教程)](documents)
- [编码常数](../const/encoding)
- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
