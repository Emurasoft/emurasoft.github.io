# 인코딩과 개행 (튜토리얼)

플러그 인에서 텍스트는 항상 UTF-16입니다. 문서의 인코딩은 EmEditor가 파일을 열거나 저장할 때만 사용됩니다. {{win}}

## 문서의 인코딩을 변경하려면

다음 예시는 문서를 서명 없는 UTF-8로 저장합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_ENCODE, CODEPAGE_UTF8 );
	Editor_Info( hwndView, EI_SET_SIGNATURE, FALSE );
	Editor_SetModified( hwndView, TRUE );   // 수정되지 않은 문서는 저장되지 않음
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

`EI_GET_ENCODE`는 현재 인코딩을 반환합니다. 값의 목록은 [인코딩 상수](../const/encoding)에 있습니다. 특정 인코딩으로 파일을 여는 방법은 [문서와 파일 다루기 (튜토리얼)](documents)을 참조하십시오.

## 모든 문자를 저장할 수 있는지 확인하려면

Windows-1252나 Shift-JIS와 같은 인코딩에는 전체 문자 중 일부만 포함되어 있습니다. `CanSave` 함수는 문자열을 검사합니다. ISO-2022-JP(50220)와 같이 이스케이프 시퀀스를 사용하는 인코딩에서는 Windows가 누락된 문자를 알려 주지 못하므로 이 함수가 작동하지 않습니다.

```cpp
static bool CanSave( UINT nCP, const std::wstring& str )
{
	if( str.empty() || nCP == 54936 )  return true;   // GB18030은 모든 문자를 포함합니다
	if( nCP == CODEPAGE_ANSI )  nCP = GetACP();   // 시스템 기본 인코딩
	if( nCP == CODEPAGE_UTF8 || nCP == CODEPAGE_UTF7 || nCP == CODEPAGE_UTF16LE || nCP == CODEPAGE_UTF16BE )  return true;   // 모든 문자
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

이 예시는 `1 0 1`을 표시합니다. Windows-1252에는 유로 기호가 있지만 일본어 문자는 없고, Shift-JIS에는 일본어 문자가 있기 때문입니다.

## 문자열을 UTF-8로 변환하려면

플러그 인이 직접 파일을 쓰거나 텍스트를 서버로 보내는 경우에는 보통 UTF-8이 필요합니다.

```cpp
// 파일에 쓰거나 서버로 보내는 경우 등을 위해 텍스트를 UTF-8로 변환합니다.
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

## 개행을 변경하려면

`EI_GET_NEWLINE_CODE`는 `FLAG_CR_AND_LF`, `FLAG_CR_ONLY`, `FLAG_LF_ONLY` 또는 `FLAG_NEWLINE_MIXED`를 반환합니다. 다음 예시는 모든 개행을 LF로 변경합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT | FLAG_FIND_SEPARATE_CRLF, L"\\r\\n|\\r", L"\\n", NULL, NULL );
}
```

`FLAG_FIND_SEPARATE_CRLF`가 꼭 필요합니다. 이 플래그가 없으면 EmEditor는 CR과 LF를 합쳐 하나의 개행으로 처리하므로 `\r`을 검색해도 아무것도 찾지 못합니다.

## 참조

- [문서와 파일 다루기 (튜토리얼)](documents)
- [인코딩 상수](../const/encoding)
- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
