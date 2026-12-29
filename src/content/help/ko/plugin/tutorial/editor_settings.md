# EmEditor의 설정 (튜토리얼)

플러그 인은 탭 하나가 공백 몇 개에 해당하는지와 같은 EmEditor의 설정을 읽을 수 있습니다. 설정을 변경할 수도 있습니다. {{win}}

설정은 두 가지로 나뉩니다.

- 탭 열 수, 줄 번호 등 [구성](../../howto/customize/config_select)의 속성. 구조체 [`CCustomizeInfo`](../structure/customize_info)에 들어 있습니다.
- **사용자 지정** 대화 상자의 공통 설정.

직접 만든 플러그 인의 설정을 저장하는 방법은 [설정 저장 (튜토리얼)](settings)을 참조하십시오.

## 구성의 설정을 읽으려면

다음 예시는 활성 문서의 탭 설정을 상태 표시줄에 표시합니다.

```cpp
// 구성의 설정을 읽습니다. 해당 이름의 구성이 없으면 false를 반환합니다.
static bool ReadConfig( CMyFrame* pFrame, LPCWSTR pszConfig, CCustomizeInfo& cust )
{
	return pFrame->GetProfileBinary( EEREG_CONFIG, pszConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD ) == SIZE_OF_CUSTOMIZE_INFO_OLD;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );

	CCustomizeInfo cust;
	if( !ReadConfig( this, szConfig, cust ) )  return;

	WCHAR sz[400];
	swprintf_s( sz, L"%s: tab columns %d, indent columns %d, %s", szConfig, cust.m_nTabSpace, cust.m_nIndentSpace, cust.m_bInsertSpacesTab ? L"spaces" : L"tabs" );
	Editor_SetStatusW( hwndView, sz );
}
```

- [`Editor_GetConfigW`](../macro/editor_getconfigw)는 문서가 사용하는 구성의 이름을 반환합니다.
- `GetProfileBinary`에 `EEREG_CONFIG`를 지정하면 그 구성의 설정을 읽습니다. 이 함수는 바이트 수를 반환하며, 해당 이름의 구성이 없으면 0을 반환합니다.
- `SIZE_OF_CUSTOMIZE_INFO_OLD`는 이 방법으로 읽을 수 있는 부분의 크기입니다. 그 뒤에 있는 멤버는 비어 있습니다. 이러한 멤버의 목록은 구조체의 페이지에 있습니다.

아래의 예시에서도 `ReadConfig` 함수를 사용합니다.

## 문서의 들여쓰기를 사용하려면

플러그 인이 여러 줄로 된 텍스트를 삽입하는 경우에는 사용자와 같은 방식으로 들여쓰십시오. 다음 예시는 구성에 따라 탭 또는 공백을 삽입합니다.

```cpp
// 한 수준 더 들여쓰는 데 필요한 텍스트를 반환합니다.
static std::wstring GetIndent( CMyFrame* pFrame, HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	CCustomizeInfo cust;
	if( !ReadConfig( pFrame, szConfig, cust ) || !cust.m_bInsertSpacesTab )  return L"\t";
	return std::wstring( cust.m_nIndentSpace, L' ' );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = L"if( ) {\n" + GetIndent( this, hwndView ) + L"\n}";
	Editor_InsertStringW( hwndView, str.c_str(), true );
}
```

설정은 언제든지 변경될 수 있으므로 필요할 때 읽으십시오. 매우 자주 필요하면 변수에 저장해 두고, `EVENT_CONFIG_CHANGED`, `EVENT_DOC_SEL_CHANGED`, `EVENT_FILE_OPENED` 이벤트가 발생할 때 다시 읽으십시오. [이벤트 처리 (튜토리얼)](events)을 참조하십시오.

## 모든 구성을 읽으려면

다음 예시는 모든 구성의 탭 열 수를 출력 모음에 씁니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumConfig( hwndView, NULL, 0 );
	std::vector<WCHAR> buf( cch + 1 );
	Editor_EnumConfig( hwndView, buf.data(), cch );

	std::wstring str;
	for( LPCWSTR p = buf.data(); *p; p += wcslen( p ) + 1 ){
		CCustomizeInfo cust;
		if( !ReadConfig( this, p, cust ) )  continue;
		str += p;
		str += L"\t" + std::to_wstring( cust.m_nTabSpace ) + L"\r\n";
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT );
}
```

[`Editor_EnumConfig`](../macro/editor_enumconfig)는 모든 이름을 차례로 이어서 반환합니다. 각 이름은 null 문자로 끝나고, 빈 이름이 목록의 끝을 나타냅니다.

## 구성을 변경하려면

가장 좋은 방법은 매크로입니다. 매크로의 [`Config`](../../macro/config/index) 개체에는 거의 모든 설정에 해당하는 속성이 있으며, 이 개체는 값을 확인하고 창을 업데이트합니다. 플러그 인은 [`Editor_RunMacro`](../macro/editor_runmacro)로 매크로를 실행할 수 있습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"const cfg = document.Config;\r\n"
		L"cfg.Indent.TabColumns = 4;\r\n"
		L"cfg.Indent.IndentColumns = 4;\r\n"
		L"cfg.Indent.InsertSpaces = true;\r\n"
		L"cfg.Save();\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

변경 내용은 이 구성을 사용하는 모든 문서에 적용됩니다. 속성의 목록은 [구성의 모든 설정](../../macro/config/settings_list)에 있습니다.

구조체를 변경하여 쓴 다음 [`Editor_LoadConfigW`](../macro/editor_loadconfigw)를 호출할 수도 있습니다. 다음 예시는 줄 번호를 표시하거나 숨깁니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );

	CCustomizeInfo cust;
	if( !ReadConfig( this, szConfig, cust ) )  return;
	cust.m_byteShowLineNum ^= LINE_NUM_SHOW;   // 줄 번호를 표시하거나 숨김
	WriteProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD, false );
	Editor_LoadConfigW( hwndView, szConfig );   // EmEditor의 창이 새 설정을 사용
}
```

구조체를 쓰기 전에 반드시 먼저 읽으십시오. 비어 있는 새 구조체를 쓰면 구성의 다른 설정이 모두 사라집니다.

문서 하나만 잠시 변경하려면 구성을 변경하지 마십시오. `EEID_WRAP_BY_WINDOW`처럼 현재 문서만 변경하는 명령이 많이 있습니다. [명령과 매크로 실행 (튜토리얼)](commands)을 참조하십시오.

## 공통 설정을 읽으려면

다음 예시는 EmEditor가 기억하는 최근 파일의 수를 표시합니다.

```cpp
static int GetCommonSetting( HWND hwndView, LPCWSTR pszName )
{
	DWORD dw = 0;
	DWORD cb = sizeof( dw );
	if( Editor_RegQueryValue( hwndView, EEREG_COMMON, NULL, pszName, REG_DWORD, (LPBYTE)&dw, &cb, 0 ) != ERROR_SUCCESS ){
		// 변경된 적이 없으므로 기본값을 가져옵니다.
		cb = sizeof( dw );
		Editor_RegQueryValue( hwndView, EEREG_COMMON, NULL, pszName, REG_DWORD, (LPBYTE)&dw, &cb, REG_QUERY_DEFAULT );
	}
	return (int)dw;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[100];
	swprintf_s( sz, L"Recent files: %d", GetCommonSetting( hwndView, L"MaxRecentFile" ) );
	Editor_SetStatusW( hwndView, sz );
}
```

EmEditor는 사용자가 설정을 변경할 때만 그 설정을 저장합니다. 그 전에는 `REG_QUERY_DEFAULT`를 지정하면 기본값이 반환됩니다. [Editor\_RegQueryValue](../macro/editor_regqueryvalue)를 참조하십시오.

설정의 이름을 찾으려면 [가져오기 및 내보내기 마법사 명령](../../cmd/tools/import_export)으로 설정을 레지스트리 파일로 내보내고, EmEditor에서 그 파일을 여십시오.

## 참조

- [CCustomizeInfo 클래스](../structure/customize_info)
- [설정 저장 (튜토리얼)](settings)
- [명령과 매크로 실행 (튜토리얼)](commands)
- [사용자 지정](../../howto/customize/index)
