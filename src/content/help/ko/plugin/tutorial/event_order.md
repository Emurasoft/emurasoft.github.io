# 이벤트의 순서 (튜토리얼)

사용자가 한 가지 작업을 해도 EmEditor는 여러 이벤트를 보내는 경우가 많습니다. 이 페이지에서는 어떤 이벤트가 어떤 순서로 발생하는지 보여 줍니다. {{win}}

## 작업별 이벤트

다음 표는 EmEditor 26.5가 보내는 이벤트입니다. 더하기 기호는 여러 이벤트가 한 번의 호출로 함께 전달된다는 뜻입니다. 화살표는 이벤트가 각각 별도의 호출로 전달된다는 뜻입니다.

| 사용자의 작업 | 이벤트 |
| --- | --- |
| 파일을 지정하여 EmEditor 시작 | EVENT\_CREATE\_FRAME → EVENT\_SET\_FOCUS → EVENT\_FILE\_OPENED → EVENT\_DOC\_SEL\_CHANGED |
| 문자 입력 또는 Enter 키 누르기 | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE → EVENT\_CHAR |
| Backspace 키 누르기, 실행 취소 또는 다시 실행 | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE |
| 텍스트를 처음으로 변경 | 위와 같은 이벤트. EVENT\_CHANGE와 같은 호출에 EVENT\_MODIFIED도 포함됩니다. |
| 커서 이동 | EVENT\_CARET\_MOVED. 텍스트가 스크롤되면 EVENT\_SCROLL도 발생합니다. |
| 텍스트 선택 | EVENT\_CARET\_MOVED → EVENT\_SEL\_CHANGED |
| 줄 정렬 또는 중복 줄 삭제 | EVENT\_CHANGE |
| 파일 저장 | EVENT\_SAVING → EVENT\_MODIFIED + EVENT\_CHANGE |
| 파일 다시 로드 | EVENT\_FILE\_OPENED → EVENT\_CHANGE |
| 새 문서 만들기 | EVENT\_DOC\_SEL\_CHANGED → EVENT\_CONFIG\_CHANGED |
| 다른 탭 선택 | EVENT\_DOC\_SEL\_CHANGED. 다른 문서의 구성이 다르면 그다음에 EVENT\_CONFIG\_CHANGED가 발생합니다. |
| 탭 닫기 | EVENT\_DOC\_CLOSE → EVENT\_DOC\_SEL\_CHANGED |
| EmEditor 종료 | EVENT\_DOC\_CLOSE → EVENT\_CLOSE\_FRAME |

세부 사항까지 모두 이 표와 같다고 가정하지 마십시오. 다른 버전에서는 이벤트가 다르게 묶일 수 있으며, 명령에 따라 EVENT\_SEL\_CHANGED나 EVENT\_CARET\_MOVED가 두 번 이상 발생할 수 있습니다.

## 플러그 인을 만들 때 주의할 점

- EVENT\_CHANGE나 EVENT\_CHAR가 발생했을 때 문서에는 이미 새 텍스트가 들어 있습니다.
- EVENT\_CHANGE는 파일을 저장할 때도 발생합니다. 이때 텍스트는 이전과 같을 수 있습니다.
- EVENT\_SEL\_CHANGED는 아무것도 선택되지 않았을 때도 발생할 수 있습니다. 선택 영역을 사용하기 전에 먼저 읽어서 확인하십시오.
- EVENT\_CHAR는 Backspace 키, Delete 키, 붙여 넣은 텍스트에 대해서는 발생하지 않습니다. 모든 변경을 감지하려면 EVENT\_CHANGE를 사용하십시오.
- EVENT\_HISTORY는 모두 바꾸기, 정렬 등 많은 줄을 한꺼번에 변경하는 명령에서는 발생하지 않습니다.
- EVENT\_CLOSE는 EmEditor를 종료할 때는 발생하지 않으며, 프레임워크는 이 이벤트를 사용자의 클래스에 전달하지 않습니다. 데이터는 EVENT\_CLOSE\_FRAME이 발생할 때 저장하십시오.

## 이벤트를 직접 확인하려면

다음 플러그 인은 임시 파일 폴더에 있는 `events.txt` 파일에 이벤트를 기록합니다. 작업을 한 다음 이 파일을 열어 보십시오.

```cpp
static void WriteLog( LPCWSTR pszText )
{
	WCHAR szPath[MAX_PATH];
	if( ExpandEnvironmentStringsW( L"%TEMP%\\events.txt", szPath, _countof( szPath ) ) == 0 )  return;
	FILE* fp = NULL;
	if( _wfopen_s( &fp, szPath, L"a, ccs=UTF-8" ) != 0 || fp == NULL )  return;
	fputws( pszText, fp );
	fclose( fp );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	static const struct { UINT nEvent; LPCWSTR pszName; } aEvents[] = {
		{ EVENT_CREATE_FRAME, L"CREATE_FRAME" }, { EVENT_CLOSE_FRAME, L"CLOSE_FRAME" },
		{ EVENT_FILE_OPENED, L"FILE_OPENED" }, { EVENT_DOC_SEL_CHANGED, L"DOC_SEL_CHANGED" },
		{ EVENT_DOC_CLOSE, L"DOC_CLOSE" }, { EVENT_CONFIG_CHANGED, L"CONFIG_CHANGED" },
		{ EVENT_SAVING, L"SAVING" }, { EVENT_MODIFIED, L"MODIFIED" },
		{ EVENT_CHANGE, L"CHANGE" }, { EVENT_CHAR, L"CHAR" }, { EVENT_HISTORY, L"HISTORY" },
		{ EVENT_SEL_CHANGED, L"SEL_CHANGED" }, { EVENT_CARET_MOVED, L"CARET_MOVED" },
		{ EVENT_SCROLL, L"SCROLL" }, { EVENT_SET_FOCUS, L"SET_FOCUS" }, { EVENT_KILL_FOCUS, L"KILL_FOCUS" },
	};
	std::wstring str;
	for( const auto& e : aEvents ){
		if( nEvent & e.nEvent )  str += std::wstring( e.pszName ) + L" ";
	}
	if( str.empty() )  return;   // 예: EVENT_IDLE
	WCHAR sz[40];
	swprintf_s( sz, L"lParam=%IX\n", (UINT_PTR)lParam );
	WriteLog( ( str + sz ).c_str() );
}
```

## 참조

- [이벤트 처리 (튜토리얼)](events)
- [이벤트](../event/index)
- [안정적인 플러그 인 만들기 (튜토리얼)](reliable)
