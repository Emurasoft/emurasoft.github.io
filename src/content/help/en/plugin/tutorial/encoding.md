# Encodings and Newlines (Tutorial)

In a plug-in, the text is always UTF-16. The encoding of the document is used only when EmEditor opens or saves a file. {{win}}

## Change the Encoding of the Document

The following example saves the document as UTF-8 without a signature.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_ENCODE, CODEPAGE_UTF8 );
	Editor_Info( hwndView, EI_SET_SIGNATURE, FALSE );
	Editor_SetModified( hwndView, TRUE );   // an unmodified document is not saved
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

`EI_GET_ENCODE` returns the present encoding. [CODEPAGE Constants](../const/encoding) lists the values. To open a file with a certain encoding, see [Working with Documents and Files (Tutorial)](documents).

## Check Whether All Characters Can Be Saved

Encodings such as Windows-1252 or Shift-JIS contain only a part of all characters. The function `CanSave` checks a string. It does not work for encodings with escape sequences, such as ISO-2022-JP (50220), because Windows cannot report missing characters for them.

```cpp
static bool CanSave( UINT nCP, const std::wstring& str )
{
	if( str.empty() || nCP == 54936 )  return true;   // GB18030 contains all characters
	if( nCP == CODEPAGE_ANSI )  nCP = GetACP();   // the system default encoding
	if( nCP == CODEPAGE_UTF8 || nCP == CODEPAGE_UTF7 || nCP == CODEPAGE_UTF16LE || nCP == CODEPAGE_UTF16BE )  return true;   // all characters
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

The example displays `1 0 1`: Windows-1252 contains the euro sign, but no Japanese characters, and Shift-JIS contains Japanese characters.

## Convert a String to UTF-8

If you write a file yourself, or send a text to a server, you usually need UTF-8.

```cpp
// Converts a text to UTF-8, for example to write it to a file or to send it to a server.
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

## Change the Newlines

`EI_GET_NEWLINE_CODE` returns `FLAG_CR_AND_LF`, `FLAG_CR_ONLY`, `FLAG_LF_ONLY`, or `FLAG_NEWLINE_MIXED`. The following example changes all newlines to LF.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT | FLAG_FIND_SEPARATE_CRLF, L"\\r\\n|\\r", L"\\n", NULL, NULL );
}
```

`FLAG_FIND_SEPARATE_CRLF` is necessary. Without it, EmEditor treats CR and LF together as one newline, and a search for `\r` finds nothing.

## See Also

- [Working with Documents and Files (Tutorial)](documents)
- [CODEPAGE Constants](../const/encoding)
- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
