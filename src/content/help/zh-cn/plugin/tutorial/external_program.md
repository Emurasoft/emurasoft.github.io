# 运行其他程序 (教程)

插件可以在不显示窗口的情况下运行编译器、脚本或其他程序，并使用该程序输出的内容。 {{win}}

## 在输出栏中显示输出

[`Editor_OutputProcess`](../macro/editor_outputprocess) 启动程序，并将其输出写入输出栏。下面的示例显示文档所在的 Git 存储库的状态。

```cpp
// 返回文档所在的文件夹。如果文档从未保存过，则返回空字符串。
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

- 该函数在程序结束之前就会返回，因此用户可以继续工作。输出会稍后出现。如果加上 `FLAG_WAIT_FINISHED`，该函数会等待程序结束。
- 最后一个参数是输出的编码。许多较新的程序输出 UTF-8。`cmd.exe` 等 Windows 命令通常使用 `GetOEMCP()`。
- 如果没有 `FLAG_INCLUDE_STDERR`，则不会显示错误消息。

如果程序输出包含文件名和行号的消息，用户可以双击该消息来打开文件。

## 用输出替换选区

使用 `FLAG_INSERT_VIEW` 时，输出会写入文档，而不是输出栏。命令中第一行之后的所有内容都是程序的输入。此示例将所选文本发送到 Python 脚本，并用脚本的输出替换选区。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 没有选择任何内容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str = L"python.exe -X utf8 C:\\Projects\\upper.py\n";   // 第一行是命令
	str += buf.data();                                                   // 其他行是输入
	Editor_OutputProcess( hwndView, NULL, str.c_str(), NULL, FLAG_INSERT_VIEW | FLAG_KEEP_DEST_RETURN_TYPE, CP_UTF8 );
}
```

例如，`upper.py` 可以包含以下几行：

```python
import sys
sys.stdout.write( sys.stdin.read().upper() )
```

即使指定了 `FLAG_WAIT_FINISHED`，该函数也总是在输出出现之前返回。

## 在插件中使用输出

如果插件需要以字符串的形式获取输出，请使用 Windows 的函数启动程序。下面的函数还可以将文本发送到程序。该示例在状态栏上显示 Git 存储库的当前分支。

```cpp
// 运行程序，将 strInput 发送到其标准输入，并将程序输出的内容存储到 strOutput。nCP 是程序使用的编码。
static bool RunProgram( std::wstring strCommand, LPCWSTR pszFolder, const std::wstring& strInput, std::wstring& strOutput, UINT nCP = CP_UTF8 )
{
	strOutput.clear();

	// 输入会写入临时文件，因此程序和插件绝不会互相等待。
	WCHAR szTempFolder[MAX_PATH], szTemp[MAX_PATH];
	GetTempPathW( _countof( szTempFolder ), szTempFolder );
	if( GetTempFileNameW( szTempFolder, L"plg", 0, szTemp ) == 0 )  return false;
	SECURITY_ATTRIBUTES sa = { sizeof( sa ), NULL, TRUE };   // 程序会继承这些句柄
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
	CloseHandle( hWrite );   // 否则 ReadFile 永远不会结束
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

// 返回文档所在的文件夹。如果文档从未保存过，则返回空字符串。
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

该函数等待期间，EmEditor 不会响应。如果程序不能很快结束，请在单独的线程中调用该函数。请参阅[在后台执行耗时的工作 (教程)](thread)。

## 安全

- 请不要用文档中的文本（例如在文档中找到的文件名）来组成命令。否则，他人提供的文档就可能运行任何程序。
- 如果路径包含空格，请在路径的两侧加上引号。
- 如果知道程序的完整路径，请使用完整路径。否则，Windows 还会在当前目录中搜索。

## 另请参阅

- [显示消息和结果 (教程)](output)
- [运行命令和宏 (教程)](commands)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [使用 Web 服务 (教程)](web_service)
