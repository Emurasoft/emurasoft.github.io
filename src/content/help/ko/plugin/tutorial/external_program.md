# 다른 프로그램 실행 (튜토리얼)

플러그 인은 컴파일러, 스크립트 또는 다른 프로그램을 창 없이 실행하고, 그 프로그램의 출력을 사용할 수 있습니다. {{win}}

## 출력을 출력 모음에 표시하려면

[`Editor_OutputProcess`](../macro/editor_outputprocess)는 프로그램을 시작하고 그 출력을 출력 모음에 씁니다. 다음 예시는 문서가 들어 있는 Git 리포지토리의 상태를 표시합니다.

```cpp
// 문서의 폴더를 반환합니다. 문서가 한 번도 저장되지 않았으면 빈 문자열을 반환합니다.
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

- 이 함수는 프로그램이 끝나기 전에 반환되므로 사용자는 작업을 계속할 수 있습니다. 출력은 조금 뒤에 나타납니다. `FLAG_WAIT_FINISHED`를 추가하면 함수가 프로그램이 끝날 때까지 기다립니다.
- 마지막 매개 변수는 출력의 인코딩입니다. 최근의 많은 프로그램은 UTF-8로 출력합니다. `cmd.exe`와 같은 Windows의 명령에는 `GetOEMCP()`가 맞는 경우가 많습니다.
- `FLAG_INCLUDE_STDERR`를 지정하지 않으면 오류 메시지가 표시되지 않습니다.

프로그램이 파일 이름과 줄 번호가 있는 메시지를 출력하면, 사용자가 메시지를 두 번 클릭하여 해당 파일을 열 수 있습니다.

## 선택 영역을 출력으로 바꾸려면

`FLAG_INSERT_VIEW`를 지정하면 출력이 출력 모음 대신 문서에 삽입됩니다. 명령의 첫 번째 줄 뒤에 있는 모든 텍스트는 프로그램의 입력이 됩니다. 다음 예시는 선택한 텍스트를 Python 스크립트에 보내고, 선택 영역을 스크립트의 출력으로 바꿉니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str = L"python.exe -X utf8 C:\\Projects\\upper.py\n";   // 첫 번째 줄은 명령
	str += buf.data();                                                   // 나머지 줄은 입력
	Editor_OutputProcess( hwndView, NULL, str.c_str(), NULL, FLAG_INSERT_VIEW | FLAG_KEEP_DEST_RETURN_TYPE, CP_UTF8 );
}
```

예를 들어 `upper.py`의 내용은 다음과 같습니다.

```python
import sys
sys.stdout.write( sys.stdin.read().upper() )
```

이 경우 함수는 `FLAG_WAIT_FINISHED`를 지정해도 항상 출력이 나오기 전에 반환됩니다.

## 플러그 인에서 출력을 사용하려면

플러그 인에 출력이 문자열로 필요하면 Windows의 함수로 프로그램을 시작하십시오. 다음 함수는 프로그램에 텍스트를 보낼 수도 있습니다. 이 예시는 Git 리포지토리의 현재 분기를 상태 표시줄에 표시합니다.

```cpp
// 프로그램을 실행하고, strInput을 표준 입력으로 보내고, 프로그램의 출력을 strOutput에 저장합니다. nCP는 프로그램이 사용하는 인코딩입니다.
static bool RunProgram( std::wstring strCommand, LPCWSTR pszFolder, const std::wstring& strInput, std::wstring& strOutput, UINT nCP = CP_UTF8 )
{
	strOutput.clear();

	// 입력을 임시 파일에 넣으므로 프로그램과 플러그 인이 서로를 기다리는 일이 없습니다.
	WCHAR szTempFolder[MAX_PATH], szTemp[MAX_PATH];
	GetTempPathW( _countof( szTempFolder ), szTempFolder );
	if( GetTempFileNameW( szTempFolder, L"plg", 0, szTemp ) == 0 )  return false;
	SECURITY_ATTRIBUTES sa = { sizeof( sa ), NULL, TRUE };   // 프로그램이 핸들을 상속함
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
	CloseHandle( hWrite );   // 닫지 않으면 ReadFile이 끝나지 않음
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

// 문서의 폴더를 반환합니다. 문서가 한 번도 저장되지 않았으면 빈 문자열을 반환합니다.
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

이 함수가 기다리는 동안 EmEditor는 응답하지 않습니다. 프로그램이 금방 끝나지 않으면 스레드에서 이 함수를 호출하십시오. [백그라운드에서 긴 작업 실행 (튜토리얼)](thread)을 참조하십시오.

## 안전하게 실행하려면

- 문서에서 찾은 파일 이름처럼 문서에 있는 텍스트로 명령을 만들지 마십시오. 그러면 다른 사람이 만든 문서 때문에 임의의 프로그램이 실행될 수 있습니다.
- 공백이 있는 경로는 따옴표로 묶으십시오.
- 프로그램의 전체 경로를 알고 있으면 전체 경로를 사용하십시오. 그렇지 않으면 Windows가 현재 디렉터리에서도 프로그램을 찾습니다.

## 참조

- [메시지와 결과 표시 (튜토리얼)](output)
- [명령과 매크로 실행 (튜토리얼)](commands)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [웹 서비스 사용 (튜토리얼)](web_service)
