# 매크로 및 플러그 인과 데이터 교환 (튜토리얼)

매크로와 다른 플러그 인은 직접 만든 플러그 인을 호출하여 숫자와 문자열을 보내고 숫자를 돌려받을 수 있습니다. 따라서 매크로에서 C++로 작성한 코드를 사용할 수 있습니다. {{win}}

## 메시지에 응답하려면

메시지의 번호와 의미는 직접 정합니다. 다음 플러그 인은 두 가지 메시지를 처리합니다.

```cpp
enum {
	MSG_GET_COUNT = 1,   // 문서에서 문자열과 일치하는 항목의 수를 반환
	MSG_INSERT_LIST = 2,   // 쉼표로 구분된 문자열의 각 항목을 한 줄에 하나씩 삽입
};

LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	LPCWSTR psz = (LPCWSTR)lParam;
	if( psz == NULL || *psz == 0 )  return -1;

	switch( wParam ){
	case MSG_GET_COUNT:
	{
		UINT64 nCount = 0;
		Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, psz, NULL, &nCount, NULL );
		return (LRESULT)nCount;
	}
	case MSG_INSERT_LIST:
	{
		std::wstring str;
		for( LPCWSTR p = psz; *p; p++ )  str += ( *p == L',' ) ? L'\n' : *p;
		Editor_InsertW( hwndView, str.c_str(), true );
		return 0;
	}
	}
	return -1;   // 알 수 없는 메시지
}
```

클래스에서 0을 반환하는 `UserMessage` 함수를 다음 줄로 바꿉니다.

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
```

문자열은 호출하는 동안에만 유효합니다. 나중에 필요하면 복사해 두십시오.

## 매크로에서 플러그 인을 호출하려면

매크로는 메시지의 번호와 문자열을 [`ExecutePlugin`](../../macro/editor/editor_executeplugin)에 전달합니다. 플러그 인은 플러그 인 사용자 지정 대화 상자의 목록에 있어야 합니다.

```javascript
n = editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1, "TODO" );
alert( n );
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 2, "apple,banana,cherry" );
```

DLL이 EmEditor의 `PlugIns` 폴더에 없으면 전체 경로를 사용하고 플래그에 `eePluginAbsolutePath`를 추가하십시오. 이 경우 다음 예시에는 `PLUGIN_FLAG_ABSOLUTE_PATH`가 필요합니다.

## 다른 플러그 인에서 플러그 인을 호출하려면

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LONG_PTR nResult = 0;
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"MyPlugin.dll", PLUGIN_FLAG_USER_MSG, 1, (LPARAM)L"TODO", &nResult );
	if( FAILED( hr ) )  return;   // 예: E_CANNOT_FIND_PLUGIN

	WCHAR sz[80];
	swprintf_s( sz, L"%Id matches", nResult );
	Editor_SetStatusW( hwndView, sz );
}
```

두 플러그 인을 모두 직접 만들었다면 `lParam`은 고유한 구조체에 대한 포인터일 수도 있습니다. 매크로는 문자열만 전달할 수 있습니다.

## 매크로에서 텍스트를 돌려받으려면

플러그 인은 JavaScript의 함수가 필요한 경우처럼 작업의 일부를 매크로로 처리할 수도 있습니다. 매크로는 [`Interface.write`](../../macro/interface/write)로 텍스트를 반환합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	HGLOBAL hResult = NULL;
	const HRESULT hr = Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL,
		L"Interface.write( new Date( 2026, 0, 31 ).getDate() + \" \" + document.selection.Text.toUpperCase() );", NULL, NULL, NULL, &hResult );
	if( hr == S_OK && hResult != NULL ){
		LPCWSTR psz = (LPCWSTR)GlobalLock( hResult );
		if( psz != NULL ){
			Editor_InsertW( hwndView, psz, true );
			GlobalUnlock( hResult );
		}
	}
	if( hResult != NULL )  GlobalFree( hResult );
}
```

## 참조

- [명령과 매크로 실행 (튜토리얼)](commands)
- [EP\_USER\_MSG](../plugin_message/ep_user_msg)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [Editor\_RunMacro](../macro/editor_runmacro)
- [플러그 인 하나에 여러 명령 넣기 (튜토리얼)](several_commands)
