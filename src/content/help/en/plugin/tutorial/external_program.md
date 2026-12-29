# Running Other Programs (Tutorial)

A plug-in can run a compiler, a script, or another program without a window, and use what the program writes. {{win}}

## Show the Output in the Output Bar

[`Editor_OutputProcess`](../macro/editor_outputprocess) starts a program and writes its output to the Output bar. The following example shows the state of the Git repository that contains the document.

```cpp
// Returns the folder of the document, or an empty string if the document was never saved.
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

- The function returns before the program ends, so the user can continue to work. The output appears a little later. If you add `FLAG_WAIT_FINISHED`, the function waits for the program.
- The last parameter is the encoding of the output. Many newer programs write UTF-8. The commands of Windows, such as `cmd.exe`, often use `GetOEMCP()`.
- Without `FLAG_INCLUDE_STDERR`, error messages do not appear.

If a program writes messages with file names and line numbers, the user can double-click a message to open the file.

## Replace the Selection with the Output

With `FLAG_INSERT_VIEW`, the output goes into the document instead of the Output bar. Everything behind the first line of the command is the input of the program. This example sends the selected text to a Python script, and the output of the script replaces the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str = L"python.exe -X utf8 C:\\Projects\\upper.py\n";   // the first line is the command
	str += buf.data();                                                   // the other lines are the input
	Editor_OutputProcess( hwndView, NULL, str.c_str(), NULL, FLAG_INSERT_VIEW | FLAG_KEEP_DEST_RETURN_TYPE, CP_UTF8 );
}
```

For example, `upper.py` can have these lines:

```python
import sys
sys.stdout.write( sys.stdin.read().upper() )
```

The function always returns before the output comes, also with `FLAG_WAIT_FINISHED`.

## Use the Output in the Plug-in

If the plug-in needs the output as a string, start the program with the functions of Windows. The following function can also send text to the program. The example shows the current branch of the Git repository on the status bar.

```cpp
// Runs a program, sends strInput to its standard input, and stores what it writes in strOutput. nCP is the encoding that the program uses.
static bool RunProgram( std::wstring strCommand, LPCWSTR pszFolder, const std::wstring& strInput, std::wstring& strOutput, UINT nCP = CP_UTF8 )
{
	strOutput.clear();

	// The input goes into a temporary file, so the program and the plug-in never wait for each other.
	WCHAR szTempFolder[MAX_PATH], szTemp[MAX_PATH];
	GetTempPathW( _countof( szTempFolder ), szTempFolder );
	if( GetTempFileNameW( szTempFolder, L"plg", 0, szTemp ) == 0 )  return false;
	SECURITY_ATTRIBUTES sa = { sizeof( sa ), NULL, TRUE };   // the program inherits the handles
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
	CloseHandle( hWrite );   // otherwise, ReadFile never ends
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

// Returns the folder of the document, or an empty string if the document was never saved.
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

EmEditor does not respond while this function waits. If the program needs more than a moment, call the function in a thread. See [Long Work in the Background (Tutorial)](thread).

## Safety

- Do not build a command from text of the document, for example a file name that you found there. A document from another person could then run any program.
- Put quotation marks around a path that contains spaces.
- Use the full path of a program if you know it. Otherwise, Windows also searches the current directory.

## See Also

- [Displaying Messages and Results (Tutorial)](output)
- [Running Commands and Macros (Tutorial)](commands)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Using a Web Service (Tutorial)](web_service)
