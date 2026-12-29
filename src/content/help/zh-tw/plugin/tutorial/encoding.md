# 編碼和換行字元 (教學)

在外掛程式中，文字一律是 UTF-16。只有在 EmEditor 開啟或儲存檔案時，才會使用文件的編碼。 {{win}}

## 變更文件的編碼

以下範例會將文件儲存為不帶簽名的 UTF-8。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_ENCODE, CODEPAGE_UTF8 );
	Editor_Info( hwndView, EI_SET_SIGNATURE, FALSE );
	Editor_SetModified( hwndView, TRUE );   // 未修改的文件不會儲存
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

`EI_GET_ENCODE` 會傳回目前的編碼。如需值的清單，請參閱[編碼常數](../const/encoding)。若要以特定的編碼開啟檔案，請參閱[處理文件和檔案 (教學)](documents)。

## 檢查是否可以儲存所有字元

Windows-1252 或 Shift-JIS 等編碼只包含所有字元的一部分。`CanSave` 函式會檢查字串。此函式不適用於使用逸出序列的編碼，例如 ISO-2022-JP (50220)，因為 Windows 無法報告這些編碼所缺少的字元。

```cpp
static bool CanSave( UINT nCP, const std::wstring& str )
{
	if( str.empty() || nCP == 54936 )  return true;   // GB18030 包含所有字元
	if( nCP == CODEPAGE_ANSI )  nCP = GetACP();   // 系統預設編碼
	if( nCP == CODEPAGE_UTF8 || nCP == CODEPAGE_UTF7 || nCP == CODEPAGE_UTF16LE || nCP == CODEPAGE_UTF16BE )  return true;   // 所有字元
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

此範例會顯示 `1 0 1`：Windows-1252 包含歐元符號，但不包含日文字元，而 Shift-JIS 包含日文字元。

## 將字串轉換為 UTF-8

如果要自行寫入檔案，或將文字傳送到伺服器，通常需要使用 UTF-8。

```cpp
// 將文字轉換為 UTF-8，例如用於寫入檔案或傳送到伺服器。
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

## 變更換行字元

`EI_GET_NEWLINE_CODE` 會傳回 `FLAG_CR_AND_LF`、`FLAG_CR_ONLY`、`FLAG_LF_ONLY` 或 `FLAG_NEWLINE_MIXED`。以下範例會將所有換行字元變更為 LF。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT | FLAG_FIND_SEPARATE_CRLF, L"\\r\\n|\\r", L"\\n", NULL, NULL );
}
```

`FLAG_FIND_SEPARATE_CRLF` 是必要的。如果沒有指定，EmEditor 會將 CR 和 LF 一起視為一個換行字元，因此搜尋 `\r` 時找不到任何內容。

## 另請參閱

- [處理文件和檔案 (教學)](documents)
- [編碼常數](../const/encoding)
- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
