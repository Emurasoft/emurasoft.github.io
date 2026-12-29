# 임시 문서에 텍스트 표시 (튜토리얼)

플러그 인은 보고서나 여러 줄로 된 설정처럼 파일이 아닌 텍스트를 새 탭에서 열 수 있습니다. 사용자는 이 탭에서 편집기의 모든 기능을 사용할 수 있습니다. {{win}}

## 보고서를 표시하려면

다음 예시는 열려 있는 모든 문서의 목록을 표시합니다. EmEditor는 이 탭을 새 문서처럼 다루므로 사용자가 파일로 저장할 수 있습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Name\tLines\r\n";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szTitle[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_SHORT_TITLEW, (LPARAM)szTitle );
		str += szTitle;
		str += L"\t";
		str += std::to_wstring( Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W ) );
		str += L"\r\n";
	}
	Editor_EditTemp( hwndView, str.c_str(), L"Report", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

제목과 아이콘 경로는 NULL이면 안 됩니다. 기본값을 사용하려면 `L""`를 지정하십시오.

## 설정을 편집하려면

`TEMP_INFO_NO_ID`를 지정하지 않으면 텍스트는 플러그 인에 속합니다. 사용자가 **저장**을 선택해도 EmEditor는 파일을 쓰지 않고, 새 텍스트와 함께 `EVENT_TEMP_SAVING`을 보냅니다.

다음 예시는 플러그 인의 설정을 탭에서 편집합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;   // 아직 열려 있음

	std::wstring str = L"// Copyright (c)\r\n";
	const DWORD cb = (DWORD)GetProfileInt( L"HeaderSize", 0 );   // 크기(바이트)
	std::vector<WCHAR> buf( cb / sizeof( WCHAR ) + 1 );
	if( cb != 0 && GetProfileBinary( L"Header", (LPBYTE)buf.data(), cb ) == cb )  str = buf.data();
	POINT_PTR pt = { 0, 0 };
	m_nTempID = Editor_EditTemp( hwndView, str.c_str(), L"Header Text", L"", L"C++", CODEPAGE_UTF8, &pt );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_TEMP_SAVING ) )  return;

	const TEMP_INFO* pInfo = (const TEMP_INFO*)lParam;
	if( m_nTempID == 0 || pInfo->nID != m_nTempID )  return;   // 다른 플러그 인의 문서
	if( pInfo->nFlags & TEMP_INFO_QUIT ){
		m_nTempID = 0;   // 문서가 닫히는 중
	}
	else if( pInfo->pszTempText != NULL ){
		const DWORD cb = (DWORD)( ( wcslen( pInfo->pszTempText ) + 1 ) * sizeof( WCHAR ) );
		WriteProfileBinary( L"Header", (LPBYTE)pInfo->pszTempText, cb, false );
		WriteProfileInt( L"HeaderSize", (int)cb );
	}
}
```

클래스에 다음 줄을 추가합니다.

```cpp
UINT m_nTempID = 0;
```

ID는 창마다 다르므로 정적 변수가 아니라 클래스의 멤버로 둡니다.

- `Editor_EditTemp`는 문서의 ID를 반환합니다. `EVENT_TEMP_SAVING`은 모든 플러그 인에 보내지므로, 이 ID를 이벤트의 ID와 비교하십시오.
- `TEMP_INFO_QUIT`는 문서가 닫히는 중이라는 뜻입니다. 그 후에는 ID가 유효하지 않습니다.
- `pszTempText`는 이벤트를 처리하는 동안에만 유효합니다. 나중에 필요하면 복사해 두십시오.

## 참조

- [Editor\_EditTemp](../macro/editor_edittemp)
- [TEMP\_INFO](../structure/temp_info)
- [설정 저장 (튜토리얼)](settings)
- [문서와 파일 다루기 (튜토리얼)](documents)
