# ほかのプログラムを実行する (チュートリアル)

プラグインでは、コンパイラーやスクリプトなどのプログラムを、ウィンドウを表示せずに実行し、その出力を利用できます。 {{win}}

## 出力をアウトプット バーに表示する

[`Editor_OutputProcess`](../macro/editor_outputprocess) は、プログラムを起動し、その出力をアウトプット バーに書き込みます。次の例では、文書が含まれる Git リポジトリの状態を表示します。

```cpp
// 文書のフォルダーを返す。一度も保存されていない文書の場合は、空の文字列を返す。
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

- この関数は、プログラムの終了を待たずに戻るため、ユーザーは作業を続けることができます。出力は少し後に表示されます。`FLAG_WAIT_FINISHED` を追加すると、関数はプログラムの終了を待ちます。
- 最後のパラメーターは、出力のエンコードです。新しいプログラムの多くは、UTF-8 で出力します。`cmd.exe` など、Windows のコマンドでは、多くの場合、`GetOEMCP()` を指定します。
- `FLAG_INCLUDE_STDERR` を指定しないと、エラー メッセージは表示されません。

プログラムがファイル名と行番号を含むメッセージを出力する場合、ユーザーはそのメッセージをダブルクリックして、ファイルを開くことができます。

## 選択範囲を出力で置き換える

`FLAG_INSERT_VIEW` を指定すると、出力はアウトプット バーではなく文書に挿入されます。コマンドの 2 行目以降は、すべてプログラムの入力になります。次の例では、選択した文字列を Python スクリプトに送り、選択範囲をスクリプトの出力で置き換えます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str = L"python.exe -X utf8 C:\\Projects\\upper.py\n";   // 最初の行はコマンド
	str += buf.data();                                                   // 2 行目以降は入力
	Editor_OutputProcess( hwndView, NULL, str.c_str(), NULL, FLAG_INSERT_VIEW | FLAG_KEEP_DEST_RETURN_TYPE, CP_UTF8 );
}
```

たとえば、`upper.py` の内容は次のようになります。

```python
import sys
sys.stdout.write( sys.stdin.read().upper() )
```

この場合、`FLAG_WAIT_FINISHED` を指定しても、関数は必ず出力が挿入される前に戻ります。

## 出力をプラグインで使用する

プラグインで出力を文字列として使用する場合は、Windows の関数でプログラムを起動します。次の関数では、プログラムに文字列を送ることもできます。この例では、Git リポジトリの現在のブランチをステータス バーに表示します。

```cpp
// プログラムを実行し、strInput を標準入力に送り、プログラムの出力を strOutput に格納する。nCP は、プログラムが使用するエンコード。
static bool RunProgram( std::wstring strCommand, LPCWSTR pszFolder, const std::wstring& strInput, std::wstring& strOutput, UINT nCP = CP_UTF8 )
{
	strOutput.clear();

	// 入力には一時ファイルを使用するため、プログラムとプラグインが互いに待ち続けることはない。
	WCHAR szTempFolder[MAX_PATH], szTemp[MAX_PATH];
	GetTempPathW( _countof( szTempFolder ), szTempFolder );
	if( GetTempFileNameW( szTempFolder, L"plg", 0, szTemp ) == 0 )  return false;
	SECURITY_ATTRIBUTES sa = { sizeof( sa ), NULL, TRUE };   // プログラムがハンドルを継承する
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
	CloseHandle( hWrite );   // 閉じないと、ReadFile が終わらない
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

// 文書のフォルダーを返す。一度も保存されていない文書の場合は、空の文字列を返す。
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

この関数が待っている間、EmEditor は応答しません。プログラムがすぐに終わらない場合は、この関数を別のスレッドで呼び出してください。[時間のかかる処理をバックグラウンドで実行する (チュートリアル)](thread)を参照してください。

## 安全のために

- 文書内で見つけたファイル名など、文書の文字列を使ってコマンドを組み立てないでください。他人が作成した文書によって、任意のプログラムが実行されるおそれがあります。
- 空白を含むパスは、引用符で囲んでください。
- プログラムの完全なパスがわかっている場合は、完全なパスを指定してください。指定しないと、Windows はカレント ディレクトリからもプログラムを探します。

## 関連項目

- [メッセージと結果を表示する (チュートリアル)](output)
- [コマンドとマクロを実行する (チュートリアル)](commands)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Web サービスを使用する (チュートリアル)](web_service)
