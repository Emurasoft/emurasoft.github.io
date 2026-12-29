# 執行其他程式 (教學)

外掛程式可以在不顯示視窗的情況下執行編譯器、指令碼或其他程式，並使用該程式輸出的內容。 {{win}}

## 在輸出列中顯示輸出

[`Editor_OutputProcess`](../macro/editor_outputprocess) 會啟動程式，並將程式的輸出寫入輸出列。以下範例會顯示文件所在的 Git 存放庫的狀態。

```cpp
// 傳回文件的資料夾。如果文件從未儲存過，則傳回空字串。
static std::wstring GetFolder( HWND hwndView )
{
	std::vector<WCHAR> path( 32768 );
	STRING_BUF sb = { path.data(), (UINT)path.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	std::wstring str = path.data();
	str.resize( str.find_last_of( L'\\' ) + 1 );
	return str;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strFolder = GetFolder( hwndView );
	if( strFolder.empty() )  return;
	Editor_OutputString( hwndView, NULL, FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
	Editor_OutputProcess( hwndView, NULL, L"git.exe status", strFolder.c_str(), FLAG_INCLUDE_STDERR, CP_UTF8 );
}
```

- 函式會在程式結束之前返回，因此使用者可以繼續工作。輸出會稍後顯示。如果加上 `FLAG_WAIT_FINISHED`，函式會等待程式結束。
- 最後一個參數是輸出的編碼。許多較新的程式會輸出 UTF-8。Windows 的命令 (例如 `cmd.exe`) 通常使用 `GetOEMCP()`。
- 如果沒有 `FLAG_INCLUDE_STDERR`，就不會顯示錯誤訊息。

如果程式輸出的訊息包含檔案名稱和行號，使用者可以按兩下訊息來開啟檔案。

## 以輸出取代選取範圍

使用 `FLAG_INSERT_VIEW` 時，輸出會插入文件，而不是輸出列。命令第一行之後的所有內容都是程式的輸入。以下範例會將選取的文字傳送到 Python 指令碼，並以指令碼的輸出取代選取範圍。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str = L"python.exe -X utf8 C:\\Projects\\upper.py\n";   // 第一行是命令
	str += buf.data();                                                   // 其他行是輸入
	Editor_OutputProcess( hwndView, NULL, str.c_str(), NULL, FLAG_INSERT_VIEW | FLAG_KEEP_DEST_RETURN_TYPE, CP_UTF8 );
}
```

例如，`upper.py` 可以包含下列幾行：

```python
import sys
sys.stdout.write( sys.stdin.read().upper() )
```

即使使用 `FLAG_WAIT_FINISHED`，函式也一律會在輸出插入之前返回。

## 在外掛程式中使用輸出

如果外掛程式需要以字串取得輸出，請使用 Windows 的函式啟動程式。以下的函式也可以將文字傳送到程式。此範例會在狀態列上顯示 Git 存放庫目前的分支。

```cpp
// 執行程式，將 strInput 傳送到其標準輸入，並將程式輸出的內容儲存到 strOutput。nCP 是程式使用的編碼。
static bool RunProgram( std::wstring strCommand, LPCWSTR pszFolder, const std::wstring& strInput, std::wstring& strOutput, UINT nCP = CP_UTF8 )
{
	strOutput.clear();

	// 輸入會寫入暫存檔案，因此程式和外掛程式不會互相等待。
	WCHAR szTempFolder[MAX_PATH], szTemp[MAX_PATH];
	GetTempPathW( _countof( szTempFolder ), szTempFolder );
	if( GetTempFileNameW( szTempFolder, L"plg", 0, szTemp ) == 0 )  return false;
	SECURITY_ATTRIBUTES sa = { sizeof( sa ), NULL, TRUE };   // 程式會繼承控制代碼
	const HANDLE hInput = CreateFileW( szTemp, GENERIC_READ | GENERIC_WRITE, 0, &sa, CREATE_ALWAYS, FILE_ATTRIBUTE_TEMPORARY | FILE_FLAG_DELETE_ON_CLOSE, NULL );
	if( hInput == INVALID_HANDLE_VALUE )  return false;
	if( !strInput.empty() ){
		std::string str( WideCharToMultiByte( nCP, 0, strInput.c_str(), (int)strInput.size(), NULL, 0, NULL, NULL ), 0 );
		WideCharToMultiByte( nCP, 0, strInput.c_str(), (int)strInput.size(), str.data(), (int)str.size(), NULL, NULL );
		DWORD dw;
		WriteFile( hInput, str.data(), (DWORD)str.size(), &dw, NULL );
		SetFilePointer( hInput, 0, NULL, FILE_BEGIN );
	}

	HANDLE hRead = NULL, hWrite = NULL;
	if( !CreatePipe( &hRead, &hWrite, &sa, 0 ) ){
		CloseHandle( hInput );
		return false;
	}
	SetHandleInformation( hRead, HANDLE_FLAG_INHERIT, 0 );

	STARTUPINFOW si = { sizeof( si ) };
	si.dwFlags = STARTF_USESTDHANDLES;
	si.hStdInput = hInput;
	si.hStdOutput = hWrite;
	si.hStdError = hWrite;
	PROCESS_INFORMATION pi = { 0 };
	const BOOL bStarted = CreateProcessW( NULL, strCommand.data(), NULL, NULL, TRUE, CREATE_NO_WINDOW, NULL, pszFolder, &si, &pi );
	CloseHandle( hWrite );   // 否則 ReadFile 永遠不會結束
	std::string str;
	if( bStarted ){
		char buf[4096];
		DWORD dw;
		while( ReadFile( hRead, buf, sizeof( buf ), &dw, NULL ) && dw > 0 )  str.append( buf, dw );
		WaitForSingleObject( pi.hProcess, INFINITE );
		CloseHandle( pi.hThread );
		CloseHandle( pi.hProcess );
	}
	CloseHandle( hRead );
	CloseHandle( hInput );
	if( !str.empty() ){
		strOutput.resize( MultiByteToWideChar( nCP, 0, str.c_str(), (int)str.size(), NULL, 0 ) );
		MultiByteToWideChar( nCP, 0, str.c_str(), (int)str.size(), strOutput.data(), (int)strOutput.size() );
	}
	return bStarted != FALSE;
}

// 傳回文件的資料夾。如果文件從未儲存過，則傳回空字串。
static std::wstring GetFolder( HWND hwndView )
{
	std::vector<WCHAR> path( 32768 );
	STRING_BUF sb = { path.data(), (UINT)path.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	std::wstring str = path.data();
	str.resize( str.find_last_of( L'\\' ) + 1 );
	return str;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strFolder = GetFolder( hwndView );
	std::wstring strOutput;
	if( strFolder.empty() || !RunProgram( L"git.exe branch --show-current", strFolder.c_str(), L"", strOutput ) )  return;
	Editor_SetStatusW( hwndView, ( L"Branch: " + strOutput.substr( 0, strOutput.find_first_of( L"\r\n" ) ) ).c_str() );
}
```

此函式等待期間，EmEditor 不會回應。如果程式需要較長的時間，請在執行緒中呼叫此函式。請參閱[在背景執行耗時的工作 (教學)](thread)。

## 安全性

- 請不要使用文件中的文字 (例如在文件中找到的檔案名稱) 組成命令。否則，他人提供的文件可能會執行任何程式。
- 如果路徑包含空格，請在路徑前後加上引號。
- 如果知道程式的完整路徑，請使用完整路徑。否則，Windows 也會搜尋目前目錄。

## 另請參閱

- [顯示訊息和結果 (教學)](output)
- [執行命令和巨集 (教學)](commands)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [使用 Web 服務 (教學)](web_service)
