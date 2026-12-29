# 명령과 매크로 실행 (튜토리얼)

플러그 인은 EmEditor의 모든 명령과 매크로를 실행할 수 있습니다. {{win}}

## 명령을 실행하려면

다음 예시는 현재 줄을 복제하고 복사본을 대문자로 변경합니다. 모든 명령의 ID는 [명령 ID 목록](../cmdid/list)을 참조하십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );   // the cursor moves to the copy
	Editor_ExecCommand( hwndView, EEID_SELECT_LOGICAL_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

모든 명령의 이름은 `EEID_`로 시작합니다. 명령은 `plugin.h`에 정의되어 있습니다.

## 명령을 사용할 수 있는지 확인하려면

다음 예시는 **편집 기호**가 꺼져 있으면 켭니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

## 매크로를 실행하려면

매크로로 이미 할 수 있는 작업이 있으면 플러그 인에서 그 매크로를 실행할 수 있습니다.

다음 예시는 문서의 줄을 정렬하는 V8 매크로를 실행합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // 텍스트가 줄 바꿈으로 끝납니다
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

## 다른 플러그 인을 실행하려면

다음 예시는 단어 개수 플러그 인을 실행하고, 플러그 인을 찾을 수 없으면 메시지를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

## 참조

- [플러그 인과 매크로 비교](../plugin_or_macro)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [매크로 및 플러그 인과 데이터 교환 (튜토리얼)](messages)
- [다른 프로그램 실행 (튜토리얼)](external_program)
- [플러그 인 하나에 여러 명령 넣기 (튜토리얼)](several_commands)
