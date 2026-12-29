# 프레임워크 함수

[플러그 인 라이브러리](https://github.com/Emurasoft/emeditor-plugin-library)의 헤더 파일 `etlframe.h`에는 클래스 템플릿 `CETLFrame`과 몇 가지 함수가 들어 있습니다. 플러그 인의 클래스는 `CETLFrame`에서 파생됩니다. {{win}}

## 헤더를 포함하기 전에

| 이름 | 의미 |
| --- | --- |
| `ETL_FRAME_CLASS_NAME` | 클래스의 이름입니다. 반드시 정의해야 합니다. |
| `VERIFY(f)` | 릴리스 빌드에서도 `f`를 실행해야 합니다. 반드시 정의해야 합니다. |
| `EE_EXTERN_ONLY` | 헤더를 둘 이상의 `.cpp` 파일에 포함하는 경우 하나를 제외한 모든 파일에서 정의합니다. |

`.cpp` 파일 하나에 `_ETL_IMPLEMENT`를 쓰십시오. 그러면 클래스의 개체를 만들고 삭제하는 함수가 만들어집니다.

## 클래스에 있어야 하는 함수

| 함수 | 호출되는 시점 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 사용자가 플러그 인을 실행할 때. |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 하나 이상의 [이벤트](../event/index)가 발생했을 때. EVENT\_CREATE와 EVENT\_CLOSE는 여기로 오지 않습니다. EVENT\_CREATE\_FRAME과 EVENT\_CLOSE\_FRAME을 사용하십시오. |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | EmEditor가 메뉴나 도구 모음을 그릴 때. |
| `BOOL QueryProperties( HWND hDlg )` | [EP\_QUERY\_PROPERTIES](../plugin_message/ep_query_properties): 설정용 대화 상자가 있으면 TRUE를 반환합니다. |
| `BOOL SetProperties( HWND hDlg )` | [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties): 대화 상자를 표시합니다. |
| `BOOL QueryUninstall( HWND hDlg )` | [EP\_QUERY\_UNINSTALL](../plugin_message/ep_query_uninstall) |
| `BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam )` | [EP\_SET\_UNINSTALL](../plugin_message/ep_set_uninstall) |
| `BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg )` | [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg): 키를 처리했으면 TRUE를 반환합니다. |
| `BOOL UseDroppedFiles( HWND hwndView )` | [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files) |
| `BOOL DisableAutoComplete( HWND hwndView )` | [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) |
| `LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )` | [EP\_USER\_MSG](../plugin_message/ep_user_msg) |

클래스에 `LRESULT SyncNow( HWND hwnd, UINT nFlags )` 함수도 둘 수 있습니다. EmEditor는 [EP\_SYNC\_NOW](../plugin_message/ep_sync_now)로 이 함수를 호출합니다. 클래스에 이 함수가 없으면 프레임워크가 0을 반환합니다.

클래스에는 [CETLFrame 멤버 변수](../member_variables/index)의 상수도 있어야 합니다.

## CETLFrame의 멤버

| 멤버 | 설명 |
| --- | --- |
| `HWND m_hWnd` | 개체가 속한 EmEditor 창(프레임)의 핸들입니다. |
| `int GetProfileInt( LPCWSTR lpszEntry, int nDefault )` | 플러그 인의 설정에서 숫자를 읽습니다. |
| `void GetProfileString( LPCWSTR lpszEntry, LPWSTR lpszBuf, DWORD cchBufSize, LPCWSTR lpszDefault )` | 문자열을 읽습니다. |
| `DWORD GetProfileBinary( LPCWSTR lpszEntry, LPBYTE lpBuf, DWORD cbBufSize )` | 구조체와 같은 데이터를 읽습니다. 바이트 수 또는 0을 반환합니다. |
| `void WriteProfileInt( LPCWSTR lpszEntry, int nValue )` | 숫자를 저장합니다. |
| `void WriteProfileString( LPCWSTR lpszEntry, LPCWSTR lpszValue )` | 문자열을 저장합니다. |
| `void WriteProfileBinary( LPCWSTR lpszEntry, const LPBYTE lpBuf, DWORD cbBufSize, bool bVariableSize )` | 데이터를 저장합니다. 크기가 바뀔 수 있으면 `bVariableSize`를 true로 지정합니다. |
| `void EraseEntry( LPCWSTR lpszEntry )` | 값 하나를 삭제합니다. |
| `void EraseProfile()` | 플러그 인의 모든 설정을 삭제합니다. |

## 함수

| 함수 | 설명 |
| --- | --- |
| `CETLFrameX* GetFrame( HWND hwnd )` | 보기, 프레임, 모음 또는 대화 상자에 해당하는 개체를 반환합니다. 개체가 없으면 NULL을 반환합니다. `GetFrameFromView`와 `GetFrameFromDlg`도 같은 일을 합니다. |
| `CETLFrameX* GetFrameFromFrame( HWND hwndFrame )` | 프레임의 핸들에 해당하는 개체를 반환합니다. |
| `HINSTANCE EEGetInstanceHandle()` | 플러그 인의 인스턴스 핸들을 반환합니다. |
| `HINSTANCE EEGetLocaleInstanceHandle()` | 텍스트가 있는 DLL의 인스턴스 핸들을 반환합니다. `_USE_LOC_DLL`에 따라 달라집니다. |
| `WORD EEGetCmdID()` | 플러그 인의 명령 ID를 반환합니다. |
| `BOOL GetModuleFile( LPWSTR szFileName )` | 폴더와 확장자를 뺀 플러그 인의 파일 이름을 반환합니다. 버퍼의 크기는 MAX\_PATH 문자여야 합니다. |
| `void GetModuleFilePath( LPCWSTR szFile, LPWSTR szPath )` | 플러그 인의 폴더에 있는 파일 `szFile`의 전체 경로를 반환합니다. 버퍼의 크기는 MAX\_PATH 문자여야 합니다. |

`GetFrame`은 기본 클래스에 대한 포인터를 반환합니다. `static_cast<CMyFrame*>( GetFrame( hwnd ) )`로 변환하십시오.

## 참조

- [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)
- [설정 저장 (튜토리얼)](../tutorial/settings)
- [플러그 인과 여러 창 (튜토리얼)](../tutorial/windows)
- [프레임워크 없이 플러그 인 만들기 (튜토리얼)](../tutorial/no_framework)
